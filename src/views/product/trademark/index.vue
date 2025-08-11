<template>
  <div>
    <el-card class="box-card">
      <el-button type="primary" size="default" icon="Plus" style="color: white;" @click="addTrademark">添加品牌</el-button>
      <!-- 表格组件，展示已有数据 -->
      <!-- border:竖着的边框 -->
      <el-table border style="margin: 10px 0;" :data="trademarkArr">
        <el-table-column label="序号" width="80px" align="center" type="index"></el-table-column>
        <!-- 默认用div展示数据，也可以使用插槽 -->
        <el-table-column label="品牌名称">
          <template #="{ row}">
            <pre style="color: black;">{{ row.tmName }}</pre>
          </template>
        </el-table-column>
        <el-table-column label="品牌LOGO">
          <template #="{ row}">
            <img :src="row.logoUrl" alt="" style="width: 100px;height: 100px;">
          </template>
        </el-table-column>
        <el-table-column label="品牌操作">
          <template #="{ row}">
            <el-button type="primary" size="small" icon="Edit" @click="updateTrademark(row)"></el-button>
            <el-popconfirm :title="`你确定要删除已有的${row.tmName}品牌吗?`" width="250px" icon="Delete" @confirm="removeTrademark(row.id)"
              >
              <template #reference>
                <el-button type="primary" size="small" icon="Delete"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页器组件 -->
      <el-pagination @size-change="sizeChange" @current-change="getHasTrademark" v-model:current-page="pageOn"
        v-model:page-size="limit" :page-sizes="[3, 5, 7, 9]" :background="true"
        layout=" prev, pager, next, jumper,->,total, sizes" :total="total" />
    </el-card>
    <!-- 添加品牌弹窗 -->
    <el-dialog v-model="dialogFormVisible" :title="trademarkParams.id ? '修改品牌' : '添加品牌'">
      <el-form style="width: 80%;" :model="trademarkParams" :rules="rules" ref="formRef">
        <el-form-item label="品牌名称" label-width="80px" prop="tmName">
          <el-input placeholder="请输入品牌名称" v-model="trademarkParams.tmName"></el-input>
        </el-form-item>
        <el-form-item label="品牌logo" label-width="80px" prop="logoUrl">
          <!-- action: 请求url-->
          <el-upload class="avatar-uploader" action="/api/admin/product/fileUpload" :headers="headers"
            :show-file-list="false" :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
            <img v-if="trademarkParams.logoUrl" :src="trademarkParams.logoUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon">
              <Plus />
            </el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <!-- 具名插槽 footer弹窗右下角 取消 and 确认 -->
      <template #footer>
        <el-button type="primary" plain size="default" @click="cancel">取消</el-button>
        <el-button type="primary" size="default" @click="confirm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import type { UploadProps } from 'element-plus'
import { reqHasTrademark, reqAddOrUpdateTrademark, reqDeleteTrademark } from '@/api/product/trademark';
import type { Records, TrademarkResponseData, Trademark } from '@/api/product/trademark/type'
// 组件逻辑
let pageOn = ref<number>(1);
//每页展示几条数据
let limit = ref<number>(3);
//存储已有品牌数据的总量
let total = ref(0)
//存储品牌数据，后续展示
let trademarkArr = ref<Records>([])
//控制显示与隐藏 添加品牌弹窗
let dialogFormVisible = ref<boolean>(false)
//定义新增品牌数据
let trademarkParams = reactive<Trademark>({
  tmName: '',
  logoUrl: ''
})
//获取el-form弹窗表单的实例
let formRef = ref()

//获取已有品牌的接口封装为一个函数：
const getHasTrademark = async (pager = 1) => {
  pageOn.value = pager
  let result: TrademarkResponseData = await reqHasTrademark(pageOn.value, limit.value);
  if (result.code == 200) {
    total.value = result.data.total;
    trademarkArr.value = result.data.records;
  }

}
//挂载完毕发送请求
onMounted(() => {
  getHasTrademark();
})
//分页器当前页码发生变化时会触发,
//自定义事件会回传数据 当前的页码a--页码
// const changePageOn = ()=>{
//   getHastrademark();
// }

//分页器页面显示数据条数改变时，从第一页开始展示
const sizeChange = () => {
  pageOn.value = 1;
  getHasTrademark();
}

//添加品牌事件回调函数
const addTrademark = () => {
  dialogFormVisible.value = true;
  trademarkParams.id = 0,
    trademarkParams.tmName = '',
    trademarkParams.logoUrl = '',

    //在新点击添加时清除上一次表单的验证信息
    //第一种写法，ts的问好语法，选择链。
    // formRef.value?.clearValidate('tmName')
    nextTick(() => {
      formRef.value.clearValidate('tmName');
      formRef.value.clearValidate('logoUrl');
    })
}

//编辑品牌事件回调
const updateTrademark = (row: Trademark) => {
  //在新点击添加时清除上一次表单的验证信息
  nextTick(() => {
    formRef.value.clearValidate('tmName');
    formRef.value.clearValidate('logoUrl');
  })
  dialogFormVisible.value = true;
  //ES6语法合并,id...
  Object.assign(trademarkParams, row)
  // trademarkParams.id = row.id;
  // trademarkParams.tmName = row.tmName;
  // trademarkParams.logoUrl = row.logoUrl
}

//新增品牌弹窗底部取消按钮
const cancel = () => {
  dialogFormVisible.value = false;
}

//新增品牌弹窗底部确认按钮
const confirm = async () => {
  //发请求之前对表单进行校验，
  //进行全部表单校验，全部通过才执行下面的请求。
  await formRef.value.validate();
  let result: any = await reqAddOrUpdateTrademark(trademarkParams);
  //update or add
  if (result.code == 200) {
    dialogFormVisible.value = false;
    ElMessage({
      type: 'success',
      message: trademarkParams.id ? '修改品牌成功' : '添加品牌成功',
    });
    getHasTrademark(trademarkParams.id ? pageOn.value : 1);
  } else {
    ElMessage({
      type: 'error',
      message: trademarkParams.id ? '修改品牌失败' : '添加品牌失败'
    });
    dialogFormVisible.value = false;
  }
}

//添加品牌弹窗上传照片之前的钩子，约束文件格式、大小
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (rawFile.type !== 'image/jpeg') {
    ElMessage.error('Avatar picture must be JPG format!')
    return false
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('Avatar picture size can not exceed 2MB!')
    return false
  }
  return true
}

//图片上传成功时的钩子
const handleAvatarSuccess: UploadProps['onSuccess'] = (
  response,
  _uploadFile
) => {
  trademarkParams.logoUrl = response.data;
  formRef.value.clearValidate('logoUrl');
}

//弹窗 品牌name自定义校验方法
const validatetmName = (_rule: any, value: any, callBack: any) => {
  if (value.length >= 2) {
    callBack();
  } else {
    callBack(new Error('品牌名称长度大于2位'))
  }
}

//添加弹窗 图片上传自定义校验
const validateLogoUrl = (_rule: any, value: any, callBack: any) => {
  if (value) {
    callBack()
  } else {
    callBack(new Error('品牌logo为必填项'))
  }
}

//表单校验规则，名字长度。。。
const rules = reactive({
  tmName: [
    { required: true, trigger: 'blur', validator: validatetmName },
  ],
  logoUrl: [
    { required: true, validator: validateLogoUrl }
  ]
})

//气泡删除确认按钮回调
const removeTrademark = async (id: number) => {
  let result = await reqDeleteTrademark(id);
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除品牌成功'
    });
    getHasTrademark(trademarkArr.value.length > 1? pageOn.value:pageOn.value-1);
  } else {
    ElMessage({
      type: 'error',
      message: '删除品牌失败'
    })
  }
}

// el-upload 上传 http 请求头，携带 Token
// 引入用户相关的仓库
import useUserStore from '@/store/modules/user'
// 获取用户相关的小仓库：获取仓库内部token，登录成功以后携带给服务器
const userStore = useUserStore()
const headers = { Token: userStore.token }
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>