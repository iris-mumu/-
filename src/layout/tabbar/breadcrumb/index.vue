<template>
   <!-- 左侧导航小图标 -->
      <el-icon style="margin-right: 10px;" @click="changeIcon">
        <component :is="LayoutSettingStore.fold ? 'Fold': 'Expand'"></component>
      </el-icon>
      <el-breadcrumb separator-icon="ArrowRight">
        <!-- 面包动态展示路由名字和标题 -->
        <el-breadcrumb-item v-for="(item,index) in $route.matched" :key="index" v-show="item.meta.title" :to="item.path">
          <!-- 面包屑图标 -->
           <el-icon style="vertical-align:-10%">
            <component :is="item.meta.icon"></component>
           </el-icon>
           <!-- 面包屑标题 -->
          <span>{{ item.meta.title }}</span>
        </el-breadcrumb-item>
      </el-breadcrumb>
</template>

<script setup lang="ts">
import {useRoute} from 'vue-router'
import useLayoutSettingStore from '@/store/modules/setting'
// 组件逻辑
//layout相关的仓库
let LayoutSettingStore = useLayoutSettingStore()
//路由对象
let $route = useRoute();
//点击回调
const changeIcon = ()=>{
  LayoutSettingStore.fold = !LayoutSettingStore.fold
}

</script>

<style scoped>
/* 样式 */
</style>