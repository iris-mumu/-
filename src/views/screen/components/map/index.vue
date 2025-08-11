<template>
  <div ref="map">

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import chinaJSON from './china.json'
// 组件逻辑
const map = ref()
//注册中国地图
echarts.registerMap('china', chinaJSON as any)
onMounted(() => {
  const myecharts = echarts.init(map.value)
  myecharts.setOption({
    geo: {
      map: 'china',
      roam: true,
      top: 60,
      left: 72,
      right: 72,
      label: {
        show: true,
        // color:'#eee'
      },
      emphasis: {
        focus: 'self',
        label: {
          color: '#eee',
          fontSize: 40,
        },
        itemStyle: {
          color: '#eee',
          borderType: [5, 10],
          borderDashOffset: 5,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
          shadowBlur: 10,
          opacity: .96,
        },

      }
    },
    series: [
      {
        type: 'lines',//航线
        data: [
          {
            coords: [
              [120.864608, 32.016212, 7],
              [117.139998, 30.377631, 1],
            ],
            lineStyle: {
              color: '#ee7f9d',
              width: 3
            },
          },
          {
            coords: [
              [109.543428,
                30.63961],
              [109.550203,
                32.225065]
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 2
            },

          },
          {
            coords: [
              [117.184811, 34.261792, 1],
              [117.139998, 30.377631, 1],
            ],
            lineStyle: {
              color: '#efe389',
              width: 3
            }
          },
          {
            coords: [
              [120.139998, 33.377631, 1],
              [117.139998, 30.377631, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
          {
            coords: [
              [118.767413, 32.041544, 1],
              [117.139998, 30.377631, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
          {
            coords: [
              [111.045704,
                33.169849, 1],
              [114.298572,
                30.584355, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
          {
            coords: [
              [112.549248,
                37.857014, 1],
              [116.405285,
                39.904989, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
          {
            coords: [
              [112.549248,
                37.857014, 1],
              [111.670801,
                40.818311, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
          {
            coords: [
              [112.549248,
                37.857014, 1],
              [91.132212,
                29.660361, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
          {
            coords: [
              [112.549248,
                37.857014, 1],
              [87.617733,
                43.792818, 1],
            ],
            lineStyle: {
              color: '#a4efc1',
              width: 3
            }
          },
        ],
        zlevel: 10, //设置这个才会有轨迹线的小尾巴

        effect: {
          show: true,
          period: 8,//// 箭头指向速度，值越小速度越快
          trailLength: 0.2,
          trailWidth: 10,
          trailColor: '#d80cfc',
          color: "#38bd98",//移动点的颜色
          constantSpeed: 30,
          // symbol: 'arrow', //箭头图标
          symbolSize: 30,//// 图标大小
          symbol: 'path://M1705.06,1318.313v-89.254l-319.9-221.799l0.073-208.063c0.521-84.662-26.629-121.796-63.961-121.491c-37.332-0.305-64.482,36.829-63.961,121.491l0.073,208.063l-319.9,221.799v89.254l330.343-157.288l12.238,241.308l-134.449,92.931l0.531,42.034l175.125-42.917l175.125,42.917l0.531-42.034l-134.449-92.931l12.238-241.308L1705.06,1318.313z',//箭头图标

        }
      }
    ]
  })
})
</script>

<style scoped>
/* 样式 */
</style>