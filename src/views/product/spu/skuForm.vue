<template>
  <div class="skuForm">
    <el-form label-width="100px">
      <el-form-item label="SKU名称">
        <el-input placeholder="请输入SKU名称" v-model="skuParams.skuName"></el-input>
      </el-form-item>
      <el-form-item label="价格（元）">
        <el-input type="number" placeholder="请输入价格" v-model="skuParams.price"></el-input>
      </el-form-item>
      <el-form-item label="重量（g）">
        <el-input type="number" placeholder="请输入重量" v-model="skuParams.weight"></el-input>
      </el-form-item>
      <el-form-item label="SKU描述">
        <el-input type="textarea" placeholder="请输入SKU描述" v-model="skuParams.skuDesc"></el-input>
      </el-form-item>
      <el-form-item label="平台属性">
        <el-form :inline="true" label-width="80px">
          <el-form-item v-for="item in attrArr" :key="item.id" :label="item.attrName">
            <el-select v-model="item.attrIdAndValueId" style="width: 240px">
              <el-option :value="`${item.id}:${value.id}`" v-for="value in item.attrValueList" :key="value.id"
                :label="value.valueName"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>
      <el-form-item label="销售属性">
        <el-form :inline="true">
          <el-form-item v-for="item in saleArr" :key="item.id" :label="item.saleAttrName">
            <el-select v-model="item.saleIdAndValueId" style="width: 240px">
              <el-option :value="`${item.id}:${value.id}`" v-for="value in item.spuSaleAttrValueList" :key="value.id"
                :label="value.saleAttrValueName"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>
      <el-form-item label="图片名称">
        <el-table border :data="ImgArr" ref="table">
          <el-table-column type="selection" width="80" align="center"></el-table-column>
          <el-table-column label="图片">
            <!-- 展示照片使用作用域插槽， -->
            <template v-slot="{ row }">
              <el-image :src="row.imgUrl" style="width: 100px;height: 100px;"></el-image>
            </template>
          </el-table-column>
          <el-table-column prop="imgName" label="名称"></el-table-column>
          <el-table-column label="操作">
            <template v-slot="{ row }">
              <el-button type="primary" size="small" @click="handler(row)">设置默认</el-button>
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
import { ref, reactive } from 'vue'
import {ElMessage} from 'element-plus'
import type { SkuData, SkuAttr, SkuSaleAttr, SpuImg, SaleAttrResponseData, SpuHasImg} from '@/api/product/spu/type'
import type { AttrResponseData } from '@/api/product/attr/type'
//引入请求的api,sku需要发请求的有品牌属性、spu照片墙、已有销售属性
import { reqAttr } from '@/api/product/attr/index'
import { reqSpuImageList, reqSpuHasSaleAttr ,reqAddSku} from '@/api/product/spu';
// 组件逻辑
let $emit = defineEmits(['changeScene'])
//存储请求回的三个数据
let attrArr = ref<SkuAttr[]>([])
let ImgArr = ref<SpuImg[]>([])
let saleArr = ref<SkuSaleAttr[]>([])
let table = ref<any>()
// 收集SKU的参数
let skuParams = reactive<SkuData>({
  // 父组件传递的数据
  category3Id: '', // 三级分类的ID
  spuId: '', // 已有的SPU的ID
  tmId: '', // SPU 品牌ID
  // v-model 收集
  skuName: '', // SKU 名字
  price: '', // SKU 价格
  weight: '', // SKU 重量
  skuDesc: '', // SKU 描述
  skuAttrValueList: [], // 平台属性
  skuSaleAttrValueList: [
    // 销售属性
    {
      saleAttrId: '', // 销售属性ID
      saleAttrValueId: '', // 销售属性值ID
    },
  ],
  skuDefaultImg: '', // 售卖SKU图片地址
})
//取消按钮的 回调
const cancel = () => {
  $emit('changeScene', { flag: 0, params: 'update' })
}

//sku方法对外暴露
const initSkuData = async (c1Id: number | string, c2Id: number | string, spu: any) => {
  //收集数据
  skuParams.category3Id = spu.category3Id
  skuParams.spuId = spu.id
  skuParams.tmId = spu.tmId

  const result: AttrResponseData = await reqAttr(c1Id, c2Id, spu.category3Id)
  // console.log(result);
  //统一存储，展示
  if (result.code == 200) {
    attrArr.value = result.data
  }

  const result_ImgList:SpuHasImg = await reqSpuImageList(spu.id)
  // console.log(result_ImgList);
  if(result_ImgList.code == 200) {

  }

  const result_SpuSaleAttr: SaleAttrResponseData = await reqSpuHasSaleAttr(spu.id)
  // console.log(result_SpuSaleAttr);

 
  ImgArr.value = result_ImgList.data
  saleArr.value = result_SpuSaleAttr.data
}
//设置默认按钮 回调
const handler = (row:SpuImg)=>{
  //勾选图片时单选 
  table.value.clearSelection()
  table.value.toggleRowSelection(row,true)
  skuParams.skuDefaultImg = row.imgUrl as string
}

//保存按钮的回调
const save = async()=>{
  //整理参数
  //平台属性 对象数组
  skuParams.skuAttrValueList = attrArr.value.reduce((prev:any,next:any)=>{
    if(next.attrIdAndValueId) {
      let [attrId,valueId] = next.attrIdAndValueId.split(':')
      prev.push({
        attrId,
        valueId
      })
    }
    return prev
  },[])
  //销售属性
  skuParams.skuSaleAttrValueList = saleArr.value.reduce((prev: any, next: any) => {
    if (next.saleIdAndValueId) {
      let [saleAttrId, saleAttrValueId] = next.saleIdAndValueId.split(':')
      prev.push({
        saleAttrId,
        saleAttrValueId,
      })
    }
    return prev
  }, [])
  //添加SKU的请求
  const result:any = await reqAddSku(skuParams)
    if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: '添加SKU成功',
    })
    // 通知父组件切换场景为0
    $emit('changeScene', { flag: 0, params: '' })
  } else {
    ElMessage({
      type: 'error',
      message: '添加SKU失败',
    })
  }
  
}

defineExpose({ initSkuData })
</script>

<style scoped>
/* 样式 */
</style>