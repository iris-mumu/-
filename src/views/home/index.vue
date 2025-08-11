<template>
  <div>
    <el-card>
      <div class="index">
        <el-image :src="useStore.avatar" class="avatar"></el-image>
        <div class="bottom">
          <h3 class="title"> <span>{{ getTime() }}好</span>{{ useStore.username }}</h3>
          <p class="subtitle">西瓜运营平台</p>
        </div>
      </div>
    </el-card>
    <div class="bottom-img">
    <svg-icon name="welcome" width="400px" height="400px"></svg-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import useUserStore from '@/store/modules//user'
import { getTime } from '@/utils/time'
let useStore = useUserStore();
// 组件逻辑
//目前首页挂载完毕后 请求
onMounted(() => {
  useStore.userinfo()
})

</script>

<style scoped long="scss">
/* 样式 */
.index {
  display: flex;

  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }

  .bottom {
    margin-left: 20px;
    margin-top:15px;

    .title {
      font-size: 30px;
      font-weight: 900;
      margin-bottom: 30px;
    }

    .subtitle {
      font-style: italic;
      color: skyblue;
    }
  }

}
.bottom-img{
  display: flex;
  justify-content: center;
}
</style>