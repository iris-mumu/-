//小仓库 关于layout组件配置的仓库

import { defineStore } from "pinia";

let useLayoutSettingStore = defineStore('SettingStore', {
  state: () => {
    return {
      fold: false, //菜单折叠的变量
      refresh: false
    }
  }
})
export default useLayoutSettingStore