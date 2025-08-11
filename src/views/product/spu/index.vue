<template>
  <div>
    <!-- 三级分类（搭建的全局组件 -->
    <Category :scene="scene"></Category>
    <!-- table -->
    <el-card style="margin: 10px 0px;">
      <div v-show="scene == 0">
        <el-button @click="addSpu" type="primary" size="default" icon="Plus"
          :disabled="!categoryStore.c3Id">添加SPU</el-button>
        <!-- 展示已有SPU数据 -->
        <el-table style="margin: 10px 0px;" border :data="records">
          <el-table-column prop="date" label="序号" type="index" align="center" width="100" />
          <el-table-column prop="spuName" label="SPU名称" />
          <el-table-column prop="description" label="SPU描述" show-overflow-tooltip />
          <el-table-column prop="address" label="操作">
            <template #="{ row }">
              <el-button type="primary" size="small" icon="Plus" title="添加SKU" @click="addSku(row)"></el-button>
              <el-button type="primary" size="small" icon="Edit" title="修改SKU" @click="updateSpu(row)"></el-button>
              <el-button type="primary" size="small" icon="Search" title="查看SKU列表" @click="findSku(row)"></el-button>
              <el-popconfirm :title="`确定要删除${row.spuName}吗?`" width="200px" @confirm="deleteSpu(row)">
                <template #reference>
                  <el-button type="primary" size="small" icon="Delete" title="删除SKU"></el-button>
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
        <!-- 分页器 -->
        <el-pagination v-model:current-page="pageOn" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]"
          :background="true" layout="prev, pager, next, jumper,->,sizes,total" :total="total" @change="getHasSpu" />
      </div>
      <!-- 添加spu以及修改spu -->
      <spuForm ref="spu" v-show="scene == 1" @changeScene="changeScene"></spuForm>
      <!-- 添加spu以及修改 -->
      <skuForm ref="sku" v-show="scene == 2" @changeScene="changeScene"></skuForm>
      <!-- dialog 对话框展示查看已有的sku数据-->
      <el-dialog title="SKU列表" v-model="show">
        <el-table border :data="skuArr">
          <el-table-column label="SKU名字" prop="skuName"></el-table-column>
          <el-table-column label="SKU价格" prop="price"></el-table-column>
          <el-table-column label="SKU重量" prop="weight"></el-table-column>
          <el-table-column label="SKU图片">
            <template #="{ row }">
              <el-image style="width: 100px; height: 100px" :src="row.skuDefaultImg"></el-image>
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { Records, HasSpuResponseData, SpuData, SkuInfoData, SkuData } from '@/api/product/spu/type'
import { ref, watch } from 'vue';
//引入三级分类的仓库，用于监听第三级数据的变化
import useCategoryStore from '@/store/modules/category'
import { reqHasSpu, reqSkuList,reqRemoveSpu} from '@/api/product/spu/index'
import spuForm from './spuForm.vue';
import skuForm from './skuForm.vue';
import { ElMessage } from 'element-plus';

// 组件逻辑
let categoryStore = useCategoryStore()
//场景切换,0--显示已有spu；1--添加spu；2--添加sku
let scene = ref<number>(0)
//分页器相关,默认页码、一页几个
let pageOn = ref<number>(1)
let pageSize = ref<number>(3)
let records = ref<Records>([])
let total = ref<number>(0)
let spu = ref<any>()
let sku = ref<any>()
//存储全部的SKU数据
let skuArr = ref<SkuData[]>([])
let show = ref<boolean>(false)

//监听三级分类id的变化
watch(() => categoryStore.c3Id, () => {
  //一级二级分类变化时，没有三级分类，不请求
  //保证有三级分类id
  if (!categoryStore.c3Id) return
  getHasSpu()
})
//此方法执行，获取某三级分类下全部已有的spu，
//三级分类id变化请求，分页器页码变化也请求，
const getHasSpu = async (pager = 1) => {
  //修改当前页码，如果没有默认第一页，比如更改sizes
  pageOn.value = pager
  const result: HasSpuResponseData = await reqHasSpu(pageOn.value, pageSize.value, categoryStore.c3Id)
  if (result.code == 200) {
    records.value = result.data.records
    total.value = result.data.total
  }
}
//添加spu按钮的回调
const addSpu = () => {
  //切换场景-》spuform
  scene.value = 1
  //调用子组件的添加事件
  spu.value.initAddSpu(categoryStore.c3Id)
}
//修改按钮的回调
const updateSpu = (row: SpuData) => {
  scene.value = 1;
  //ref获取子组件实例(spu)，调用子组件请求方法，四个请求，获取完整的spu数据
  spu.value.initHasSpuData(row)

}
//自定义事件，子给父传
const changeScene = (obj: any) => {
  scene.value = obj.flag
  //再次获取全部的已有SPU
  if (obj.params == 'update') {
    //更新留在当前页
    getHasSpu(pageOn.value)
  } else {
    getHasSpu()
  }

}
//添加sku 回调事件
const addSku = (row: SpuData) => {
  scene.value = 2
  sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row)
}
//查看SKU列表的数据
const findSku = async (row: SpuData) => {
  const result: SkuInfoData = await reqSkuList(row.id as number)
  if (result.code == 200) {
    skuArr.value = result.data
    show.value = true
  }
}
//删除SPU按钮 的回调
const deleteSpu = async(row:SpuData)=>{
  const result = await reqRemoveSpu(row.id as number)
  console.log(result);
  if(result.code == 200) {
    ElMessage({
      type:'success',
      message:'删除成功'
    })
    //
    getHasSpu(records.value.length>1?pageOn.value:pageOn.value-1)
  }else{
    ElMessage({
      type:'success',
      message:'删除失败'
    })
  }
  
}
//路由组件销毁前，清空数据---统一放在仓库清楚
// onBeforeUnmount(()=>{
//   categoryStore.$reset()
// })

</script>

<style scoped>
/* 样式 */
</style>