<template>
  <div class="tabbar">
    <div class="tabbar_left">
     <Breadcrumb></Breadcrumb>
    </div>
    <!-- 右侧功能按钮 -->
    <div class="tabbar_right">
      <Setting></Setting>
    </div>
  </div>
</template>

<script setup lang="ts">
import Breadcrumb from './breadcrumb/index.vue'
import Setting from './setting/index.vue'
// 组件逻辑

</script>

<style scoped lang="scss">
/* 样式 */
.tabbar{
  width: 100%;
  height: 100%;
  display:flex;
  justify-content: space-between;
  // background-image: linear-gradient(to right,rgb(168, 156, 156),rgb(221, 172, 172),rgb(218, 141, 141));

  .tabbar_left{
    display: flex;
    align-items: center;
    margin-left: 20px;
  }

  .tabbar_right{
    display: flex;
    align-items: center;
  }

}
</style>