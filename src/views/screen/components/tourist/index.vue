<template>
  <div>
    <div class="top">
      <div class="left-content">
        <p class="title">实时游客统计</p>
        <p class="bg"></p>
      </div>
      <p class="right">可预约总量：<span>9999</span>人</p>
    </div>
    <div class="number">
      <span v-for="(item, index) in people" :key=index>{{ item }}</span>
    </div>
    <!-- 盒子展示echasrts展示图形 -->
    <div class="charts" ref="charts">

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import 'echarts-liquidfill'
// 组件逻辑
let people = ref('215908人')
let charts = ref()
let mycharts:any = null
let timer: number
onMounted(() => {
  mycharts = echarts.init(charts.value)
  mycharts.setOption({
    //系列，决定展示什么图形📈
    series: [{
      type: 'liquidFill',
      data: [0.7, 0.6, 0.5], // 多层波浪
      radius: '90%',
      label: {
        formatter: '{a|完成率}\n{b|70%}',
        rich: {
          a: { fontSize: 14, color: '#555' },
          b: { fontSize: 26, fontWeight: 'bold', color: '#ff5722' }
        }
      },
      backgroundStyle: {
         borderColor: '#156ACF',
        borderWidth: 2,
        shadowBlur: 10
      },
      outline: {
        show: true,
        borderDistance: 5,
        itemStyle: {
          shadowColor: 'rgba(0, 0, 0, 0.4)',
          borderWidth: 4
        }
      }
    }]

  })
})
let value = 0.3;
timer = setInterval(() => {
  value = (Math.random() * 0.9 + 0.2);
  mycharts.setOption({
    series: [{
      data: [value, value - 0.1, value - 0.2], // 保持多层波浪的层次感
      label: {
        // 保持富文本格式，动态更新百分比
        formatter: `{a|完成率}\n{b|${Math.round(value * 100)}%}`,
        rich: { // 需重新指定富文本样式（更新时不会继承初始配置）
          a: { fontSize: 14, color: '#555' },
          b: { fontSize: 26, fontWeight: 'bold', color: '#ff5722' }
        }
      }
    }]
  });
}, 3000);
// 组件卸载时清理资源，避免内存泄漏
onUnmounted(() => {
  if (timer) {
    clearInterval(timer) // 清除定时器
  }
  if (mycharts) {
    mycharts.dispose() // 销毁图表实例
  }
})
</script>

<style scoped lang="scss">
/* 样式 */
.tourist {
  background: url(../../images/dataScreen-main-lb.png) no-repeat;
  background-size: 100% 100%;
  margin-top: 15px;
  padding: 0 5px;

  .top {
    margin-left: 17px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .left-content {
      margin-top: 20px;

      .title {
        color: white;
        font-size: 20px;
        margin: 0;
      }

      .bg {
        width: 68px;
        height: 7px;
        background: url(../../images/dataScreen-title.png) no-repeat;
        background-size: 100% 100%;
        margin-top: 8px;
      }
    }

    .right {

      color: white;
      font-size: 20px;
      margin-top: 60px;

      span {
        color: yellowgreen;
        font-style: italic;
      }
    }
  }

  .number {
    padding: 10px;
    margin-top: 30px;
    display: flex;

    span {
      flex: 1;
      height: 40px;
      text-align: center;
      line-height: 40px;
      background: url(../../images/total.png);
      background-size: 100% 100%;
      color: #29fcff
    }
  }

  .charts {
    width: 100%;
    height: 240px;
  }
}
</style>