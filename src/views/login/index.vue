<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
      <!-- 登录的表单 -->
        <el-form class="login_form" :model="loginForm" :rules="rules" ref="loginForms">
          <h1>Hello</h1>
          <h2> Welcome to the Management background</h2>
             <el-form-item prop="username">
              <el-input :prefix-icon="User" v-model="loginForm.username"></el-input>
             </el-form-item>
             <el-form-item prop="password">
              <el-input type="password" :prefix-icon="Lock" v-model="loginForm.password" show-password></el-input>
             </el-form-item>
             <el-form-item>
              <el-button :loading="loading" class="login_btn" type="primary" size="default" @click="login">登录</el-button>
             </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
import { User ,Lock} from '@element-plus/icons-vue'
import { reactive ,ref} from 'vue';
import {useRouter,useRoute} from 'vue-router';
import { ElNotification } from 'element-plus';
//引入获取当前时间的函数
import {getTime} from '@/utils/time'

//引入用户相关的小仓库
import useUserStore from '@/store/modules/user'
let useStore = useUserStore()

//获取el-form组件校验输出是否合法从而可以登录
const loginForms = ref()

//获取路由器
let $router =  useRouter()

//获取路由对象
let $route = useRoute()

//定义loading控制登录按钮加载小动画
let loading = ref(false)

//收集表单里账号与密码的数据
let loginForm = reactive({
  username:'admin',
  password:'111111'
})

//登录按钮回调事件
const login = async()=>{
  //保证表单的校验全部通过才能点击登录，弹窗
  await loginForms.value.validate()
  
  //登录按钮的加载小动画
  loading.value = true
  //点击登录按钮之后
  // 1、给仓库发送登录请求；a：请求成功--转到后台界面；b：请求失败-弹出错误信息
  try{
    //.then
    //登录成功执行
    await useStore.userLogin(loginForm)
    //编程式导航 ? 跳转到首页or历史停留页面
    let redirect:any = $route.query.redirect
    $router.push({path:redirect || '/' })

    //弹出登录成功信息
    ElNotification({
      type:'success',
      message:'登录成功',
      title:`Hi，${getTime()}好`
    })
    //
    loading.value = false
  } catch (error) {
    loading.value = false
    //弹出错误信息
    ElNotification({
      type:'error',
      message:(error as Error).message
    })
  }
  
  
}

//自定义校验规则函数
const validatorUserName=(_rule:any,value:any,callback:any)=>{
  //rule：校验规则对象
  //value：表单元素文本内容
  //函数：符合条件callback放行通过
  //不符合条件调用callback，注入错误信息
  if(value.length >= 5) { //可以改成手机号正则匹配
    callback()
  } else {
    callback(new Error('账号长度至少五位'))
  }
}
const validatorPassword = (_rule:any,value:any,callback:any)=>{
  if(value.length >= 6) {
    callback()
  } else {
    callback(new Error('密码长度至少五位'))
  }
}

//定义表单数据的合格性（用户名+密码）
const rules = {
  //required必须要校验的，最短、最长，错误提示信息，触发校验行为
  username:[
    // {required: true,min: 5, max: 10, message: 'Length should be 5 to 10', trigger: 'change' }
    {trigger:'change',validator:validatorUserName}
  ],
  password:[
    // {required: true,min: 6, max: 25, message: 'Length should be 6 to 25', trigger: 'change' }
    {trigger:'change',validator:validatorPassword}
  ]
}

</script>

<style scoped lang="scss">
/* 样式 */
.login_container{
  width: 100%;
  height: 100vh;
  background:url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;
}
.login_form{
  position: relative;
  width: 80%;
  top: 30vh;
  background: url('@/assets/images/login_form.png') no-repeat;
  background-size: cover;
  padding: 40px;
}
h1{
  color: white;
  font-size: 40px;
}
h2{
  color: white;
  font-size: 20px;
  margin: 20px 0;
}
.login_btn{
  width: 100%;
  color: white;
}
</style>