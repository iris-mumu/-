//全局自定义指令--实现按钮权限的判断
import pinia from "@/store"
import useUserStore from "@/store/modules/user"
let userStore = useUserStore(pinia)
export const isHasButton = (app: any) => {
  app.directive('has', {
    //使用这个自定义指令的DOM挂载完毕后会执行一次
    mounted(el: any, option: any) {
      //在用户信息buttons里没有，让父节点remove自己
      if (!userStore.buttons.includes(option.value)) {
        el.parentNode.removeChild(el)
      }
    }
  })
}