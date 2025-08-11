<template>
  <div class="logo" v-if="setting.logoHidden">
    <img :src="setting.logo" alt="">
    <p>{{ setting.title }}</p>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
//
import setting from '@/setting'
</script>

<style scoped lang="scss">
/* 样式 */
.logo{
  width: 100%;
  height: $base-menu-logo-height;
  color:white;
  display: flex;
  align-items: center;
  padding: 20px;
  img{
    width: 35px;
    height: 35px;
  }

  p{
    font-size: $base-menu-title-fontSize;
    margin-left: 10px;
  }
}
</style>