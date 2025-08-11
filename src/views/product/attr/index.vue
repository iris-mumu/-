<template>
  <div>
    <!-- 三级分类组件 -->
    <Category :scene="scene" />
    <el-card style="margin: 10px 0;">
      <div v-show="scene == 0">
        <el-button @click="addAttr" type="primary" size="default" icon="Plus"
          :disabled="categoryStore.c3Id ? false : true">添加属性</el-button>
        <el-table border style="margin: 10px 0;" :data="attrArr">
          <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
          <el-table-column label="属性名称" width="120px" prop="attrName"></el-table-column>
          <el-table-column label="属性值名称" prop="">
            <template v-slot="{row}">
              <el-tag style="margin:5px" v-for="item in row.attrValueList" :key="item.id">{{ item.
                valueName }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120px">
            <template v-slot="{row}">
              <!-- 编辑属性值 -->
              <el-button type="primary" size="small" icon="Edit" @click="updateAttr(row)"></el-button>
              <el-popconfirm :title="`确定删除${row.attrName}吗`" width="200px" @confirm="deleteAttr(row.id)">
                <template #reference>
                  <el-button type="primary" size="small" icon="Delete"></el-button>
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div v-show="scene == 1">
        <!-- 展示添加属性和修改数据的结构 -->
        <el-form :inline="true">
          <el-form-item label="属性名称">
            <el-input placeholder="请输入属性名称" v-model="attrParams.attrName"></el-input>
          </el-form-item>
        </el-form>
        <el-button @click="addAttrValue" :disabled="!attrParams.attrName" type="primary" size="default"
          icon="Plus">添加属性值</el-button>
        <el-button type="primary" plain size="default" @click="cancel">取消</el-button>
        <el-table border style="margin:10px 0" :data="attrParams.attrValueList">
          <el-table-column width="80px" type="index" align="center" label="序号"></el-table-column>
          <el-table-column label="属性值名称">
            <template #="{ row, $index }">
              <!-- row :即为当前属性值对象-->
              <el-input :ref="(vc: any) => inputArr[$index] = vc" v-show="row.flag" @blur="toLook(row, $index)"
                size="small" placeholder="请输入属性值名称" v-model="row.valueName"></el-input>
              <div v-show="!row.flag" @click="toEdit(row, $index)">{{ row.valueName }}</div>
            </template>
          </el-table-column>
          <el-table-column label="属性值操作">
            <template #="{ $index }">
              <el-button type="primary" size="small" icon="Delete"
                @click="(_$event: any) => attrParams.attrValueList.splice($index, 1)"></el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button type="primary" size="default" @click="save"
          :disabled="(attrParams.attrValueList.length > 0 && attrParams.attrValueList[0].valueName !== '') ? false : true">保存</el-button>
        <el-button type="primary" plain size="default" @click="cancel">取消</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, nextTick ,onBeforeUnmount} from 'vue'
import { reqAttr, reqAddOrUpdateAttr, reqRemoveAttr } from '@/api/product/attr';
import useCategoryStore from '@/store/modules/category';
import type { AttrResponseData, Attr, AttrList, AttrValue } from '@/api/product/attr/type';
import { ElMessage } from 'element-plus';
// 组件逻辑
let categoryStore = useCategoryStore()
let attrArr = ref<AttrList>([])
//定义card组件内容切换变量,0--展示table；1--展示添加修改属性结构
let scene = ref<number>(0);
//数组--存储对应的添加属性组件实例el-input，聚焦
let inputArr = ref<any>([])
//收集添加属性的相关数据
let attrParams = reactive<Attr>({
  attrName: '', //新增属性名字
  attrValueList: [ //新增属性值数组
  ],
  categoryId: '', //三级分类的ID
  categoryLevel: 3,//代表三级分类
})

watch(() => categoryStore.c3Id, () => {
  //清空上一次查询的数据
  attrArr.value = [];
  //确保三级分类得有才能发送请求
  if (!categoryStore.c3Id) return;
  //获取id
  getAttr()
})
//获取属性的方法，把请求封装成函数
const getAttr = async () => {
  //获取分类的id
  const { c1Id, c2Id, c3Id } = categoryStore;
  let result: AttrResponseData = await reqAttr(c1Id, c2Id, c3Id);
  if (result.code === 200) {
    attrArr.value = result.data
  }
}

//添加属性 的按钮回调
const addAttr = () => {
  //先清空数据
  Object.assign(attrParams, {
    attrName: '', //新增属性名字
    attrValueList: [ //新增属性值数组
    ],
    //按钮点击时 收集三级分类的id 方便后续添加属性使用
    categoryId: categoryStore.c3Id, //三级分类的ID
    categoryLevel: 3,//代表三级分类
  })
  scene.value = 1;
}
//table表中 修改属性按钮的回调
const updateAttr = (row: Attr) => {
  scene.value = 1;
  //将已有的属性对象row赋值给attrParams对象， 
  // 数组里包着对象，assign浅拷贝会有bug,深拷贝两种方式：json、lodash
  Object.assign(attrParams, JSON.parse(JSON.stringify(row)))
}
//取消按钮的回调
const cancel = () => {
  scene.value = 0;
}

//添加属性值按钮的回调--table需要新增一行
const addAttrValue = () => {
  attrParams.attrValueList.push({
    valueName: '',
    flag: true,//添加属性-属性值时，输入框的编辑查看状态，失焦为查看模式
  });
  //获取最后el-input组件聚焦
  nextTick(() => {
    inputArr.value[attrParams.attrValueList.length - 1].focus();
  })
}
//添加属性的保存按钮 回调事件
const save = async () => {
  let result: any = await reqAddOrUpdateAttr(attrParams);
  if (result.code == 200) {
    scene.value = 0;
    ElMessage({
      type: 'success',
      message: attrParams.id ? '修改成功' : '添加成功',
    });
    //添加成功后 重新获取属性
    getAttr();
  } else {
    ElMessage({
      type: 'error',
      message: attrParams.id ? '修改失败' : '添加失败',
    })
  }
}

//添加属性-属性值时，输入框的编辑查看状态，失焦为查看模式
const toLook = (row: AttrValue, $index: number) => {
  //非法判断，为空
  if (row.valueName.trim() == '') {
    //属性值为空，从属性数组中删除
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: 'error',
      message: '属性值不能为空'
    })
    return
  }
  //非法判断，重复属性
  let repeat = attrParams.attrValueList.find((item) => {
    //当前元素不做判断
    if (item != row) {
      return item.valueName === row.valueName
    }
  })
  if (repeat) {
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: 'error',
      message: '属性值不能重复'
    })
    return;
  }
  //失焦为查看模式
  row.flag = false
}

//输入框的编辑状态
const toEdit = (row: AttrValue, $index: number) => {
  row.flag = true;

  //nextTick:响应式数据发生变化，获取更新的DOM（组件实例）
  nextTick(() => {
    inputArr.value[$index].focus();
  })
}

//删除某个属性
const deleteAttr = async (attrId: number) => {
  let result: any = await reqRemoveAttr(attrId);
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    });
    //重新请求一下属性
    getAttr();
  } else {
    ElMessage({
      type: 'error',
      message: '删除失败',
    })
  }
}

//路由组件销毁时，仓库数据清空
onBeforeUnmount(()=>{
  categoryStore.$reset();
})
</script>

<style scoped>
/* 样式 */
</style>