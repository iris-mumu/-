<template>
  <div>
    <el-card>
      <el-form :inline="true">
        <el-form-item label="一级分类">
          <el-select :disabled="scene==0?false:true" style="width: 220px;" v-model="categoryStore.c1Id" @change="handler">
            <!-- value下拉菜单收集的数据 -->
            <el-option v-for="c1 in categoryStore.c1Arr" :key="c1.id" :label="c1.name" :value="c1.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="二级分类">
          <el-select :disabled="scene==0?false:true" style="width: 220px;" v-model="categoryStore.c2Id" @change="handlerSec">
            <el-option v-for="c2 in categoryStore.c2Arr" :key="c2.id" :label="c2.name" :value="c2.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="三级分类">
          <el-select :disabled="scene==0?false:true" style="width: 220px;" v-model="categoryStore.c3Id">
            <el-option v-for="c3 in categoryStore.c3Arr" :key="c3.id" :label="c3.name" :value="c3.id"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted ,onBeforeUnmount} from 'vue';
//引入 分类相关的仓库
import useCategoryStore from '@/store/modules/category';
let categoryStore = useCategoryStore();

//组件挂载完毕，通知仓库发送请求
onMounted(() => {
  getC1();
})

//通知仓库获取一级分类的方法
const getC1 = () => {
  return categoryStore.getC1();
}

//一级分类下拉菜单的change事件
const handler = () => {
  //将二级、三级、表单清空
  categoryStore.c2Id = '',
  categoryStore.c3Arr = [],
  categoryStore.c3Id = '',
  categoryStore.getC2();
}

//二级分类下拉菜单的change事件
const handlerSec = () => {
  //将三级、表单清空
  categoryStore.c3Id = '',
  categoryStore.getC3();
}
//接收父组件传递过来的scene
defineProps(['scene'])

//路由组件销毁前，清空数据
onBeforeUnmount(()=>{
  categoryStore.$reset()
})
</script>

<style scoped>
/* 样式 */
</style>