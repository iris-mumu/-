<template>
  <div class="line">
    <div class="title">
      <p>用户趋势</p>
      <img src="../../images/dataScreen-title.png" alt="">
    </div>
    <div class="charts" ref="line"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
// 组件逻辑
let line = ref()
onMounted(()=>{
  let myline = echarts.init(line.value)
  myline.setOption({
    title:{
      text:'点击量趋势'
    },
    xAxis: {
      type: 'category',
      // 两侧不留白
      boundaryGap: 0,
      // 分割线
      splitLine: {
        show: false,
      },
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      // 刻度
      axisTick: {
        show: true,
      },
    },
    yAxis: {
      // 分割线
      splitLine: {
        show: false,
      },
      // 轴线设置
      axisLine: {
        show: true,
      },
      // 刻度
      axisTick: {
        show: true,
      },
    },
    grid:{
      left:40,
      top:0,
      right:0,
      bottom:20
    },
    series: [
      {
        type: 'line',
        data: [1, 240, 6, 100, 1, 200, 2],
        // 平滑曲线
        smooth: true,
        // 区域填充样式
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: '#FF0087', // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#FFBF00', // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
      },
    ],
  })
})
</script>

<style scoped>
/* 样式 */
.line{
  width: calc(100% - 40px);
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 10px 20px;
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
  .charts{
    height: calc(100% - 40px);
  }
}
</style>