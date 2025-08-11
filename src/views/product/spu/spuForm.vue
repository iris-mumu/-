<template>
  <div>
    <el-form label-width="100px">
      <el-form-item label="SPU名称">
        <el-input placeholder="请输入SPU名称" v-model="SpuParams.spuName"></el-input>
      </el-form-item>
      <el-form-item label="SPU品牌">
        <el-select style="width: 200px" v-model="SpuParams.tmId">
          <el-option v-for="item in AllTradeMark" :key="item.id" :label="item.tmName" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="SPU描述">
        <el-input type="text" placeholder="请输入SPU描述" v-model="SpuParams.description"></el-input>
      </el-form-item>
      <el-form-item label="SPU图片">
        <el-upload v-model:file-list="imgList" action="/api/admin/product/fileUpload" list-type="picture-card"
          :on-preview="handlePictureCardPreview" :on-remove="handleRemove" :before-upload="handlerUpload">
          <el-icon>
            <Plus />
          </el-icon>
        </el-upload>

        <el-dialog v-model="dialogVisible">
          <img w-full :src="dialogImageUrl" alt="Preview Image" style="width:100%;height:100%" />
        </el-dialog>
      </el-form-item>
      <el-form-item label="SPU销售属性">
        <el-select v-model="saleAttrIdAndValueName" style="width: 200px"
          :placeholder="unSelectSaleAttr.length ? `剩余${unSelectSaleAttr.length}属性未选择` : '无未选择属性'">
          <el-option v-for="item in unSelectSaleAttr" :key="item.id" :label="item.name"
            :value="`${item.id}:${item.name}`"></el-option>
        </el-select>
        <el-button @click="addSaleAttr" :disabled="!saleAttrIdAndValueName" style="margin-left:10px;" type="primary"
          size="default" icon="Plus">添加销售属性</el-button>
        <!-- table -->
        <el-table border style="margin: 10px 0px;" :data="saleAttr">
          <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
          <el-table-column label="属性名" width="120px" prop="saleAttrName"></el-table-column>
          <el-table-column label="销售属性值">
            <!-- row为当前spu已有的销售属性对象 -->
            <template #="{ row}">
              <el-tag style="margin: 0 5px;" @close="row.spuSaleAttrValueList.splice(index, 1)"
                v-for="(item, index) in row.spuSaleAttrValueList" :key="item.id" closable>
                {{ item.saleAttrValueName }}
              </el-tag>
              <el-input @blur="toLook(row)" v-model="row.saleAttrValue" v-if="row.flag == true" placeholder="请输入属性值"
                size="small" style="width: 100px;"></el-input>
              <el-button @click="toEdit(row)" v-else type="primary" size="small" icon="Plus"></el-button>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100px">
            <template #="{$index }">
              <el-button type="primary" size="small" icon="Delete" @click="saleAttr.splice($index, 1)"></el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="default" @click="save">保存</el-button>
        <el-button type="primary" plain size="default" @click="cancel">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus';
import type { SaleAttrValue, SpuData, Trademark, AllTradeMark, SpuHasImg, SaleAttrResponseData, SpuImg, SaleAttr, HasSaleAttr } from '@/api/product/spu/type';
import { reqAllTradeMark, reqSpuImageList, reqSpuHasSaleAttr, reqAllSaleAttr, reqAddOrUpdateSpu } from '@/api/product/spu/index'
// 组件逻辑
let $emit = defineEmits(['changeScene'])
//取消按钮切换场景，回调函数传父
const cancel = () => {
  $emit('changeScene', {flag:0,params:'update'})
}

//存储SPU的数据（请求回的:全部品牌的数据、商品图片、销售属性（所有｜已有)
let AllTradeMark = ref<Trademark[]>([])
let imgList = ref<SpuImg[]>([])
let saleAttr = ref<SaleAttr[]>([])
let allSaleAttr = ref<HasSaleAttr[]>([])
let dialogVisible = ref<boolean>(false)
let dialogImageUrl = ref<string>('')
//剩余未被选择的属性
let saleAttrIdAndValueName = ref<string>('')
//存储已有的spu对象
let SpuParams = ref<SpuData>({
  category3Id: '',
  spuName: '',
  description: '',
  tmId: '',
  spuImageList: [],
  spuSaleAttrList: [],
})
//更新SPU获取现有的spu数据
const initHasSpuData = async (spu: SpuData) => {
  //存储spu父传递的数据先展示
  SpuParams.value = spu
  //spu父组件传递的spu对象（不完整,继续在子组件内发送四个请求，获取展示
  let result: AllTradeMark = await reqAllTradeMark()
  // console.log(result);

  let result_Img: SpuHasImg = await reqSpuImageList(spu.id as number)
  // console.log(result_Img);

  let result_SaleAttr: SaleAttrResponseData = await reqSpuHasSaleAttr(spu.id as number)
  // console.log(result_SaleAttr);

  let result_AllSaleAttr = await reqAllSaleAttr()
  // console.log(result_AllSaleAttr);

  //存储全部品牌的数据、商品图片、销售属性（所有｜已有)
  AllTradeMark.value = result.data
  imgList.value = result_Img.data.map(item => {
    return {
      name: item.imgName,
      url: item.imgUrl
    }
  })
  saleAttr.value = result_SaleAttr.data
  allSaleAttr.value = result_AllSaleAttr.data
}
//照片墙放大功能
const handlePictureCardPreview = (file: any) => {
  dialogImageUrl.value = file.url
  //放大弹窗
  dialogVisible.value = true
}
//照片墙删除照片
const handleRemove = () => {
}
//上传照片前的钩子判断格式和大小
const handlerUpload = (file: any) => {
  if (file.type == 'image/png' || file.type == 'image/jpeg' || file.type == 'image/gif') {
    if (file.size / 1024 / 1024 < 3) {
      return true
    } else {
      ElMessage({
        type: 'error',
        message: '3MB!'
      })
    }
    return false
  } else {
    ElMessage.error('文件格式不正确')
    return false
  }
}
//计算出还未添加的销售属性，all - has 
let unSelectSaleAttr = computed(() => {
  return allSaleAttr.value.filter(item => {
    return saleAttr.value.every(attr => {
      return attr.saleAttrName != item.name
    })
  })
})
//添加属性按钮
const addSaleAttr = () => {
  //剩余销售属性
  const [baseSaleAttrId, saleAttrName] = saleAttrIdAndValueName.value.split(':')
  //在添加销售属性时，构建一个新的，push进table
  let newSaleAttr: SaleAttr = {
    baseSaleAttrId: Number(baseSaleAttrId),
    saleAttrName,
    spuSaleAttrValueList: []
  }
  saleAttr.value.push(newSaleAttr)
  saleAttrIdAndValueName.value = ''
}
//增加属性值按钮
const toEdit = (row: SaleAttr) => {
  //输入框和按钮二选一，
  row.flag = true
  row.saleAttrValue = ''
}
//表单元素失焦 事件回调：把新增的属性值push到属性数组里
const toLook = (row: SaleAttr) => {
  //收集到的属性ID和名字
  const { baseSaleAttrId, saleAttrValue } = row
  //整理成服务器需要的形式
  let newSaleAttrValue: SaleAttrValue = {
    baseSaleAttrId,
    saleAttrValueName: (saleAttrValue as string)
  }
  //非法判断
  if ((saleAttrValue as string).trim() == '') {
    ElMessage({
      type: 'error',
      message: '属性值不能为空'
    })
    return
  }
  //判断属性值是否重复
  const repeat = row.spuSaleAttrValueList.find(item => {
    return item.saleAttrValueName == saleAttrValue
  })
  if (repeat) {
    ElMessage({
      type: 'error',
      message: '属性名不能重复'
    })
    return
  }

  //追加新的属性值对象
  row.spuSaleAttrValueList.push(newSaleAttrValue)
  //切换查看模式、按钮出现
  row.flag = false
}
//最下方保存按钮 事件
const save = async () => {
  //整理参数
  //照片墙的数据
  SpuParams.value.spuImageList = imgList.value.map((item: any) => {
    return {
      imgName: item.name,
      imgUrl: (item.response && item.response.data) || item.url
    }
  })
  //整理销售属性的数据
  SpuParams.value.spuSaleAttrList = saleAttr.value
  //发请求：添加spu｜修改
  let result: any = await reqAddOrUpdateSpu(SpuParams.value)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: SpuParams.value.id ? '更新成功' : '添加成功'
    })
    $emit('changeScene', {flag:0,params:SpuParams.value.id?'update':'add'})
  } else {
    ElMessage({
      type: 'error',
      message: SpuParams.value.id ? '更新失败' : '添加失败'
    })
  }

}

//添加一个新的SPU，初始化
const initAddSpu = async (c3Id: number | string) => {
  //清空数据
  Object.assign(SpuParams.value, {
    category3Id: '',
    spuName: '',
    description: '',
    tmId: '',
    spuImageList: [],
    spuSaleAttrList: [],
  })
  //清空照片墙和销售属性...
  imgList.value = []
  saleAttr.value = []
  saleAttrIdAndValueName.value= ''
  //存储三级id
  SpuParams.value.category3Id = c3Id
  //获取全部品牌
  let result: AllTradeMark = await reqAllTradeMark()
  //获取销售属性
  let result_AllSaleAttr = await reqAllSaleAttr()
  //存储数据
  AllTradeMark.value = result.data
  allSaleAttr.value = result_AllSaleAttr.data

}

//对外暴露
defineExpose({ initHasSpuData, initAddSpu })
</script>

<style scoped>
/* 样式 */
</style>