<template>
  <svg :style="{width,height}">
      <use :xlink:href= "prefix+name" :fill="color"></use>
    </svg>
</template>

<script setup lang="ts">
// 组件逻辑
//
defineProps({
  prefix:{
    type:String,
    default:'#icon-'
  },
  name:String,
  color:{
    type:String,
    default:''
  },
  width:{
    type:String,
    dafault:'16px'
  },
  height:{
    type:String,
    dafault:'16px'

  }
})
</script>

<style scoped>
/* 样式 */
</style>