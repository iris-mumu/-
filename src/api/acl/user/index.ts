//用户管理模块的接口
import request from "@/utils/request";
import type { UserResponseData, User, AllRoleResponseData, SetRoleData } from './type'

//枚举地址
enum API {
  //获取全部用户的账号信息
  ALLUSER_URL = '/admin/acl/user/',
  //添加一个用户
  ADDUSER_URL = '/admin/acl/user/save',
  //编辑用户信息
  UPDATEUSER_URL = '/admin/acl/user/update',
  //获取全部职位，以及当前用户的职位
  ALLROLE_URL = '/admin/acl/user/toAssign/',
  //给已有用户分配角色
  SETROLE_URL = '/admin/acl/user/doAssignRole',
  //删除某个账号
  DELETEUSER_URL = '/admin/acl/user/remove/',
  // 批量删除用户接口
  DELETEALLUSER_URL = '/admin/acl/user/batchRemove',
}

export const reqUserInfo = (page: number, limit: number, username: string) => request.get<any, UserResponseData>(API.ALLUSER_URL + `${page}/${limit}?username=${username}`)

export const reqAddOrUpdateUser = (data: User) => {
  if (data.id) {
    return request.put<any, any>(API.UPDATEUSER_URL, data)
  } else {
    return request.post<any, any>(API.ADDUSER_URL, data)
  }
}

export const reqAllRole = (adminId: number) => request.get<any, AllRoleResponseData>(API.ALLROLE_URL + adminId)

export const reqSetUserRole = (data: SetRoleData) => request.post<any, any>(API.SETROLE_URL, data)

export const reqRemoveUser = (adminId: number) => request.delete<any, any>(API.DELETEUSER_URL + adminId)

// 批量删除账号接口
export const reqRemoveBatchUser = (idList: number[]) =>
  request.delete(API.DELETEALLUSER_URL, { data: idList })