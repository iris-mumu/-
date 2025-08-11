//进行axios的二次封装。使用请求与响应拦截器
import axios from 'axios'
//引入ele弹窗组件
import { ElMessage } from 'element-plus'
//引入用户仓库
import useUserStore from '@/store/modules/user';

//1、利用axios对象的create方法,去创建axios实例（配置基础路径、超时时间
let request = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000,
});
//2、request实例添加请求和响应拦截器
request.interceptors.request.use((config) => {
  //获取用户仓库，
  let useStore = useUserStore()
  if (useStore.token) {
    config.headers.token = useStore.token
  }
  //config配置对象，headers属性请求头，给服务器端携带公共参数
  //返回配置对象
  return config
})
//3、响应拦截器
request.interceptors.response.use((response) => {
  //
  return response.data
}, (error) => {
  //
  let message = ''
  let status = error.response
  switch (status) {
    case 401:
      message = "token过期";
      break;
    case 403:
      message = '无权访问';
      break;
    case 404:
      message = "请求地址错误";
      break;
    case 500:
      message = "服务器出现问题";
      break;
    default:
      message = "无网络";
  }
  ElMessage({
    type: 'error',
    message
  });
  return Promise.reject(error)
})

export default request
