//创建用户相关的小仓库

import { defineStore } from 'pinia'
//引入接口
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user'
import type { loginFormData, loginResponseData, userInfoResponseData } from '@/api/user/type'
//引入用户状态的数据类型
import type { UserState } from './types/type'
//引入本地存储 读取保存 方法
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from '@/utils/token'
//引入路由（常量路由 
import { constantRoute, asyncRoute, anyRoute } from '@/router/routes'
import router from '@/router'
//引入深拷贝方法
//@ts-ignore
import cloneDeep from 'lodash/cloneDeep'
//用户不同职位对应动态展示路由
function filterAsyncRoute(asyncRoute: any, routes: any) {
  return asyncRoute.filter((item: any) => {
    if (routes.includes(item.name)) {
      if (item.children && item.children.length > 0) {
        item.children = filterAsyncRoute(item.children, routes)
      }
      return true
    }
  })
}
//创建用户小仓库
let useUserStore = defineStore('User', {
  //小仓库存储数据
  state: (): UserState => {
    return {
      token: GET_TOKEN(), //用户唯一标识token
      // token: localStorage.getItem('TOKEN'), //用户唯一标识token
      menuRoutes: constantRoute, //仓库存储生成菜单需要数组（路由）
      username: '',
      avatar: '',
      //是否包含按钮
      buttons: []
    }
  },
  //异步｜逻辑的地方
  actions: {
    //用户登录的方法
    async userLogin(data: loginFormData) {
      //登录请求
      let result: loginResponseData = await reqLogin(data)
      //成功：token-200 失败 201 -失败信息
      //登录成功后要存储token，用户标识
      if (result.code === 200) {
        //pinia仓库存储一下token
        //由于pinia｜vuex 存储数据是利用js对象
        this.token = (result.data as string)
        //本地存储持久化存储一份
        SET_TOKEN((result.data as string))
        // localStorage.setItem('TOKEN', (result.data.token as string))
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    //获取用户信息，调用封装的api接口，
    async userinfo() {
      //从reqUserInfo获取用户信息存在仓库里（头像名字）
      let result: userInfoResponseData = await reqUserInfo()
      if (result.code == 200) {
        this.username = result.data.name
        this.avatar = result.data.avatar
        this.buttons = result.data.buttons
        //计算用户的异步路由
        let userAsyncRoute = filterAsyncRoute(cloneDeep(asyncRoute), result.data.routes)
        this.menuRoutes = [...constantRoute, ...userAsyncRoute, anyRoute]
        //目前路由器管理的只有常量路由，要动态追加计算完的路由
        const allRoutes = [...userAsyncRoute, anyRoute]
        allRoutes.forEach((route: any) => {
          router.addRoute(route)
        });
        // console.log(router.getRoutes());
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    //退出登录的逻辑
    async userLogout() {
      let result: any = await reqLogout();
      if (result.code == 200) {
        //接口通知服务器token失效
        this.token = "";
        this.username = "";
        this.avatar = "";
        REMOVE_TOKEN();
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }


    }

  },
  getters: {


  }
})
//对外暴露获取小仓库
export default useUserStore