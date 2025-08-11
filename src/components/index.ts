//引入项目中全部的全局组件
import SvgIcon from '@/components/SvgIcon/index.vue'
import Pagination from '@/components/Pagination/index.vue'
import Category from '@/components/Category/index.vue'
//引入element-plus的图标组件
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import type { App } from 'vue'
//全局对象
const allGloablCompnent: any = { SvgIcon, Pagination, Category }
//对外暴露插件对象
export default {
  //必须叫install方法
  install(app: App) {
    //统一注册为app上的全局组件
    Object.keys(allGloablCompnent).forEach(key => {
      app.component(key, allGloablCompnent[key])
    });
    //导入所有图标并进行全局注册。
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component)
    }
  }
}
