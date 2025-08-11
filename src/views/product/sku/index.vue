<template>
  <div>
    <el-card>
      <el-table border style="margin: 10px 0px;" height="100vh" :data="skuArr">
        <el-table-column label="序号" type="index" align="center" width="90px"></el-table-column>
        <el-table-column label="名称" show-overflow-tooltip width="180px" prop="skuName"></el-table-column>
        <el-table-column label="描述" show-overflow-tooltip width="210px" prop="skuDesc"></el-table-column>
        <el-table-column label="图片" width="150px">
          <template v-slot="{ row }">
            <el-image :src="row.skuDefaultImg" style="width: 100px; height: 100px;"></el-image>
          </template>
        </el-table-column>
        <el-table-column label="重量" width="150px" prop="weight"></el-table-column>
        <el-table-column label="价格" width="150px" prop="price"></el-table-column>
        <el-table-column label="操作" width="250px" fixed="right">
          <template v-slot="{ row }">
            <el-button :type="row.isSale == 1 ? 'primary' : 'success'" size="small"
              :icon="row.isSale == 1 ? 'bottom' : 'Top'" @click="updateSale(row)"></el-button>
            <el-button type="primary" size="small" icon="Refresh" @click="updateSku"></el-button>
            <el-button type="info" size="small" icon="InfoFilled" @click="findSku(row)"></el-button>
            <el-popconfirm :title="`确定删除${row.skuName}吗?`" width="200px" @confirm="removeSku(row.id)">
              <template #reference>
                <el-button type="danger" size="small" icon="Delete"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[1, 2, 3, 5]"
        :background="true" layout=" prev, pager, next, jumper,->,sizes,total" :total="total" @current-change="getHasSku"
        @size-change="handler" />
      <!-- 抽屉组件--展示商品详情 -->
      <el-drawer v-model="drawer">
        <el-descriptions title="查看商品详情" column="1">
          <el-descriptions-item label="名称">{{ skuInfo.skuName }}</el-descriptions-item>
          <el-descriptions-item label="描述">
            {{ skuInfo.skuDesc }}
          </el-descriptions-item>
          <el-descriptions-item label="价格">
            <el-tag size="small">{{ skuInfo.price }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="平台属性">
            <el-tag size="small" style="margin:5px" v-for="item in skuInfo.skuAttrValueList" :key="item.id">{{
              item.valueName
              }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="销售属性">
            <el-tag size="small" style="margin:5px" v-for="item in skuInfo.skuSaleAttrValueList" :key="item.id">{{
              item.saleAttrValueName }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="商品图片">
            <el-carousel :interval="4000" type="card" height="200px">
              <el-carousel-item v-for="item in skuInfo.skuImageList" :key="item.id">
                <el-image :src="item.imgUrl" style="width: 100%;height: 100%;"></el-image>
              </el-carousel-item>
            </el-carousel>
          </el-descriptions-item>
        </el-descriptions>
      </el-drawer>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { reqSkuList, reqSaleSku, reqCancelsale, reqSkuInfo, reqRemoveSku } from '@/api/product/sku/index'
import type { SkuResponseData, SkuData, SkuInfoData } from '@/api/product/sku/type'
import { ElMessage } from 'element-plus'
// 组件逻辑
//分页器属性设置
let pageNo = ref<number>(1)
let pageSize = ref<number>(5)
let total = ref<number>(0)
let skuArr = ref<SkuData[]>([])
//抽屉组件显示
let drawer = ref<boolean>(false)
let skuInfo = ref<any>({})

//组件挂载完毕
onMounted(() => {
  getHasSku()
})
//获取sku方法 //分页器change事件
const getHasSku = async (pager = 1) => {
  pageNo.value = pager
  let result: SkuResponseData = await reqSkuList(pageNo.value, pageSize.value)
  total.value = result.data.total
  skuArr.value = result.data.records
}
//分页器下拉菜单变化 的回调事件
const handler = (_pageSizes: number) => {
  getHasSku()
}
//商品上架与下架
const updateSale = async (row: SkuData) => {
  //isSale==1，上架状态，要变为下架
  if (row.isSale == 1) {
    await reqCancelsale(row.id)
    ElMessage({ type: 'success', message: '下架成功' })
    getHasSku(pageNo.value)
  } else {
    await reqSaleSku(row.id)
    ElMessage({ type: 'success', message: '上架成功' })
    getHasSku(pageNo.value)
  }
}
//更新
const updateSku = () => {
  ElMessage({ type: 'success', message: '正在更新中....' })
}
//抽屉组件 按钮回调
const findSku = async (row: SkuData) => {
  drawer.value = true
  const result: SkuInfoData = await reqSkuInfo(row.id)
  skuInfo.value = result.data

}
//删除按钮的 回调事件
const removeSku = async (id:number)=>{
  const result:any = await reqRemoveSku(id)
  console.log(result);
  if(result.code == 200) {
    ElMessage({
      type:'success',
      message:'删除成功'
    })
    getHasSku()
  }else {
    ElMessage({
      type:'success',
      message:'删除失败，系统数据不允许删除'
    })
  }
}

</script>

<style scoped>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>