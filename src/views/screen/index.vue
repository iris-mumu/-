<template>
  <div class="container">
    <!-- 数据大屏内容展示区 -->
    <div class="screen" ref="screen">
      <!-- 大屏顶部 -->
      <div class="top">
        <Top></Top>
      </div>
      <!-- 大屏底部 -->
      <div class="bottom">
        <div class="left">
          <Tourist class="tourist"></Tourist>
          <Sex class="sex"></Sex>
          <Age class="age"></Age>
        </div>
        <div class="center">
          <Map class="map"></Map>
          <Line class="line"></Line>
        </div>
        <div class="right">
          <Rank class="rank"></Rank>
          <Year class="year"></Year>
          <Couter class="couter"></Couter>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted ,onUnmounted} from 'vue'
import Top from './components/top/index.vue'
import Tourist from './components/tourist/index.vue'
import Sex from './components/sex/index.vue'
import Age from './components/age/index.vue'
import Map from './components/map/index.vue'
import Line from './components/line/index.vue'
import Rank from './components/rank/index.vue'
import Year from './components/year/index.vue'
import Couter from './components/couter/index.vue'
// 组件逻辑
//获取数据大屏展示数据的盒子dom元素
let screen = ref()
onMounted(() => {
  screen.value.style.transform=`scale(${getScale()}) translate(-50%,-50%)`
})
//定义大屏缩放比例
function getScale(w = 1920, h = 1080) {
  const ww = window.innerWidth / w
  const wh = window.innerHeight / h
  return ww < wh ? ww : wh
}
// 处理视口变化的函数
const handleResize = () => {
  // 关键：先判断 screen.value 是否存在，再访问 style
  if (screen.value) {
    screen.value.style.transform = `scale(${getScale()}) translate(-50%,-50%)`;
  }
};
//监听视口变化--再次缩放平移
window.onresize = ()=>{
  handleResize()
  screen.value.style.transform=`scale(${getScale()}) translate(-50%,-50%)`
}
// 组件卸载时移除事件监听（避免内存泄漏）
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});

</script>

<style scoped long="scss">
/* 样式 */
.container {
  width: 100vw;
  height: 100vh;
  background: url(./images/bg.png) no-repeat;
  background-size: cover;

  .screen {
    position: fixed;
    width: 1920px;
    height: 1080px;
    left: 50%;
    top: 50%;
    transform-origin: left top;
    .top{
      width: 100%;
      height: 40px;
      
    }
    .bottom{
      display: flex;

      .right{
        flex: 1;
         height: 1040px;
        display: flex;
        flex-direction: column;
        .rank{
          flex: 1.2;
        }
        .year{
          flex: 0.8;
        }
        .couter{
          flex: 1.2;
        }
      }
      .left{
        flex: 1;
        height: 1040px;
        display: flex;
        flex-direction: column;
        .tourist{
          flex: 1.2;
        }
        .sex{
          flex: 1;
        }
        .age{
          flex: 1;
        }

      }
      .center{
        flex: 2.5;
        display: flex;
        flex-direction: column;
        .map{
          flex: 3.5;
        }
        .line{
          flex: 1;
        }
      }
    }
  }
}
</style>