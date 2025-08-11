<template>
  <div class="layout_container">
    <!-- left 菜单-->
     <div class="layout_slider">
      <Logo></Logo>
      <!-- 展示菜单 -->
       <!-- 滚动组件 -->
        <el-scrollbar class="scrollbar">
          <!-- 多级菜单 -->
           <el-menu :collapse="LayoutSettingStore.fold" :default-active="$route.path" background-color="#001529" text-color="white">
            <Menu :menuList="userStore.menuRoutes"></Menu>
          </el-menu>
        </el-scrollbar>
     </div>
     <!-- top silder -->
      <div class="layout_tabbar" :class="{fold:LayoutSettingStore.fold}">
        <Tabbar></Tabbar>

      </div>
      <!-- contnent 内容展示-->
       <div class="layout_main" :class="{fold:LayoutSettingStore.fold}">
        <Main></Main>
       </div>
  </div>
</template>


<script setup lang="ts">
// 组件逻辑
//获取路由对象
import {useRoute} from 'vue-router'
//引入左侧菜单logo子组件
import Logo from './logo/index.vue'
//引入菜单组件
import Menu from './menu/index.vue'
//右侧内容展示区域
import Main from './main/index.vue'
//Tabbar
import Tabbar from './tabbar/index.vue'

//获取用户相关的小仓库
import useUserStore from '@/store/modules/user';
let userStore = useUserStore()
//引入tabbar的setting小仓库
import useLayoutSettingStore from '@/store/modules/setting'
let LayoutSettingStore = useLayoutSettingStore()

//获取路由，选中路由所在的根菜单
let $route = useRoute()

</script>

<style scoped lang="scss">
/* 样式 */
.layout_container{
  width: 100%;
  height: 100vh;

  .layout_slider{
    color: white;
    width: $base-menu-width;
    height: 100vh;
    background: $base-menu-background;
    transition: all .3s;

    .scrollbar{
      width: 100%;
      height: calc(100vh - $base-menu-logo-height);

      .el-menu{
        border-right: none;
      }
    }
  }

  .layout_tabbar{
    position: fixed;
    width: calc(100% - $base-menu-width);
    height: $base-tabbar-height;
    top: 0px;
    left: $base-menu-width;
    transition: all .3s;

    &.fold{
      width:calc(100vw - $base-menu-min-width);
      left:$base-menu-min-width
    }
  }

  .layout_main{
    position: absolute;
    width: calc(100% - $base-menu-width);
    height: calc(100vh - $base-tabbar-height);
    left: $base-menu-width;
    top:$base-tabbar-height;
    padding: 20px;
    overflow: auto;
    transition: all .3s;

    &.fold{
      width:calc(100vw - $base-menu-min-width);
      left:$base-menu-min-width
    }
  }
}
</style>