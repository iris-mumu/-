//路由鉴权：控制用户能否访问某些路由页面

import router from '@/router'
import nprogress from 'nprogress'
//引入进度条样式
import 'nprogress/nprogress.css'
nprogress.configure({ showSpinner: false })

//获取用户仓库内的token，来判断用户是否登录
import useUserStore from './store/modules/user'
import pinia from './store'

import setting from './setting'

//全局守卫：项目中任意路由切换都会触发的钩子

const userStore = useUserStore(pinia)

//全局前置守卫
router.beforeEach(async (to: any, _from: any, next: any) => {
  //next:放行函数
  nprogress.start();
  const token = userStore.token
  //切换路由不丢失数据
  const username = userStore.username
  //通过token判断是否登录，登录了才可以访问菜单路由等，同时登录后也不能再访问登录页面。

  if (token) {//登录
    if (to.path == '/login') {
      next({ path: '/' })
    } else {
      if (username) {
        //
        next()
      } else {
        //切换路由时没有用户信息，在守卫这里发送获取请求
        try {
          await userStore.userinfo();
          //白屏
          next({ ...to })
        }
        catch (error) {
          //token过期；用户手动修改本地token；退出登录-》用户的数据清空
          await userStore.userLogout()
          next({ path: '/login', query: { redirect: to.path } })
        }
      }
    }
  } else {//非登录
    if (to.path == '/login') {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.path } })
    }
  }
  //

})

//全局后置守卫
router.afterEach((to: any, _from: any) => {
  document.title = `${setting.title} - ${to.meta.title}`
  nprogress.done();
})

//第一个问题：切换路由进度条nprogress
//第二个问题：路由鉴权（路由组件访问权限的设置
//全部路由组件：登录｜404｜任意路由｜首页｜数据大屏｜权限管理（三个子路由｜商品管理（四个子路由

