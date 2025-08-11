//登录接口需要携带参数ts类型
export interface loginFormData {
  username: string;
  password: string;
}

//定义全部接口返回数据都拥有ts类型
export interface responseData {
  code: number,
  message: string,
  ok: boolean
}

//登录接口返回数据类型
export interface loginResponseData extends responseData {
  data: string
}

//获取用户信息接口的返回数据类型
export interface userInfoResponseData extends responseData {
  data: {
    routes: string[],
    buttons: string[],
    roles: string[],
    name: string,
    avatar: string
  }
}





