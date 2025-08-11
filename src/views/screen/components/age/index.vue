<template>
  <div>
    <div class="title">
      <p>年龄比例</p>
      <img src="../../images/dataScreen-title.png" alt="">
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
// 组件逻辑
let charts = ref()
onMounted(() => {
  const mycharts = echarts.init(charts.value)
  let option = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      top: 'center',
      right: 'right',
      orient:'vertical',
      padding:[5,3],
      itemGap:20,
      textStyle:{
        color:'white',
        fontSize:14
      }
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['40%', '55%'],
        avoidLabelOverlap: false,
        padAngle: 5,
        itemStyle: {
          borderRadius: 10
        },
        label: {
          show: true,
          position: 'inside',
          formatter: '{d}%'
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 1048, name: 'Search Engine' },
          { value: 735, name: 'Direct' },
          { value: 580, name: 'Email' },
          { value: 484, name: 'Union Ads' },
          { value: 300, name: 'Video Ads' }
        ]
      }
    ],
    grid:{
      left:0,
      right:0,
      top:0,
      bottom:0
    }
  };
  mycharts.setOption(option)
})

</script>

<style scoped>
/* 样式 */
.age {
  width: 100%;
  height: 100%;
  background: url(../../images//dataScreen-main-lc.png) no-repeat;
  background-size: 100% 100%;

  .title {
    margin-left: 20px;
    margin-top: 5px;

    p {
      color: white;
      font-size: 20px;
    }

    img {
      margin-top: 8px;
    }
  }

  .charts {
    width: 100%;
    height: 100%;
  }
}
</style>