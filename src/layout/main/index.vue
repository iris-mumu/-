<template>
  <!-- 路由组件出口位置 -->
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <!-- 渲染layout一级路由组件的子路由 -->
      <component :is="Component" v-if="flag"/>
    </transition>
  </router-view>
</template>

<script setup lang="ts">
//nextTick()​等待下一次 DOM 更新刷新的工具方法。
import {watch,ref,nextTick} from 'vue'
//引入layout配置小仓库
import useLayoutSettingStore from '@/store/modules/setting';
let LayoutSettingStore = useLayoutSettingStore()
// <--- 组件逻辑 --->
//当前组件是否需要刷新即销毁重建
let flag = ref(true)

//监听layout配置仓库关于set按钮的变化（刷新、全屏。。。
watch(()=>LayoutSettingStore.refresh,()=>{
  //v-if=flag,路由组件销毁
  flag.value = false
  nextTick(()=>{
    flag.value = true
  })
})

</script>

<style scoped>
/* 样式 */
.fade-enter-from{
  opacity: 0;
}
.fade-enter-active{
  transition: all 1s;
}
.fade-enter-to{
  opacity: 1;
}


</style>