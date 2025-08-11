<template>
  <!-- 刷新、全屏、设置、头像 -->
  <el-button size="small" icon="Refresh" circle @click="updateRefresh"></el-button>
  <el-button size="small" icon="FullScreen" circle @click="fullScreen"></el-button>
  <el-popover title="主题设置" :width="300" trigger="hover">
    <el-form>
        <el-form-item label="主题颜色">
          <el-color-picker @change="setColor" :teleported="false" v-model="color" show-alpha :predefine="predefineColors" size="small"/>
        </el-form-item>
        <el-form-item label="夜晚模式">
          <el-switch @change="drakChange" v-model="dark" size="default" inline-prompt active-icon="Moon"
    inactive-icon="Sunny"/>
        </el-form-item>
      </el-form>
    <template #reference>
      <el-button size="small" icon="Setting" circle></el-button>
    </template>
  </el-popover>
  <img :src="userStore.avatar" alt="" style="width: 24px; height: 24px; margin: 0 12px; border-radius :50%;">
  <!-- 小下拉菜单，退出登录 -->
  <el-dropdown>
    <span class="el-dropdown-link">
      {{ userStore.username }}
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue'
//获取路由器对象
import { useRouter, useRoute } from 'vue-router';
let $router = useRouter();//路由器对象
let $route = useRoute();  //路由对象
//获取用户相关的仓库
import userUserStore from '@/store/modules/user'
let userStore = userUserStore()
//获取layout配置的小仓库
import useLayoutSettingStore from '@/store/modules/setting';
let LayoutSettingStore = useLayoutSettingStore();
let dark = ref<boolean>(false)

// <---组件逻辑--->
//刷新按钮的回调，仓库里的refresh状态取反
const updateRefresh = () => {
  LayoutSettingStore.refresh = !LayoutSettingStore.refresh
}

//全屏按钮的回调
const fullScreen = () => {
  //DOM对象的一个属性：判断当前是否为全屏的模式
  let full = document.fullscreenElement
  if (!full) {
    document.documentElement.requestFullscreen();//全屏模式
  } else {
    document.exitFullscreen();//点击切换退出全屏
  }
}
//点击退出登录的回调：接口api清除信息，token、返回登录页面
const logout = async () => {
  //首先要告诉服务器退出登录接口，token无效/现在mock没有这个接口先不写
  //其次仓库中关于用户的数据清空，
  //然后跳转到登录页面。
  await userStore.userLogout();
  $router.push({ path: '/login', query: { redirect: $route.path } })
}
//暗黑模式
const drakChange = ()=>{
  const html = document.documentElement
  dark.value?html.className = 'dark' :''
}
//主题颜色的设置
const setColor = ()=>{
  //通知js修改根结点的属性
  const html = document.documentElement
  html.style.setProperty('--el-color-primary',color.value)

}

const color = ref('rgba(255, 69, 0, 0.68)')
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
</script>

<style scoped>
/* 样式 */
</style>