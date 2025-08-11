<template>
  <div>
    <el-card style="height: 80px;">
      <el-form :inline="true" class="form">
        <el-form-item label="用户名">
          <el-input style="width: 200px" placeholder="请输入用户名" v-model="keyword" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="default" icon="Search" :disabled="!keyword" @click="search">搜索</el-button>
          <el-button type="primary" size="default" @click="reset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card style="margin: 10px 0px;">
      <el-button type="primary" size="default" @click="addUser">添加用户</el-button>
      <el-button type="info" size="default" :disabled="!selectionArr.length" @click="deleteSelectionUser">批量删除</el-button>
      <!-- 表格展示用户信息 -->
      <el-table @selection-change="selectionChange" style="margin: 10px 0px;" border :data="userArr">
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column label="#" align="center" type="index"></el-table-column>
        <el-table-column label="ID" align="center" prop="id"></el-table-column>
        <el-table-column label="用户名字" align="center" prop="username" show-overflow-tooltip></el-table-column>
        <el-table-column label="用户昵称" align="center" prop="name"></el-table-column>
        <el-table-column label="用户角色" align="center" prop="roleName" show-overflow-tooltip></el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime" show-overflow-tooltip></el-table-column>
        <el-table-column label="更新时间" align="center" prop="updateTime" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" width="260px" align="center">
          <template v-slot="{ row }">
            <el-button type="primary" size="small" icon="user" @click="setRole(row)">分配角色</el-button>
            <el-button type="primary" size="small" iocn="Edit" @click="updateUser(row)">编辑</el-button>
            <el-popconfirm :title="`确定删除${row.username}账号吗?`" width="240px" @confirm="deleteUser(row.id)">
              <template #reference>
                <el-button type="primary" size="small" icon="Delete">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页器 -->
      <el-pagination v-model:current-page="pageOn" v-model:page-size="pageSize" :page-sizes="[1, 5, 7, 9]"
        :background="true" layout="prev, pager, next, jumper,->,sizes,total" :total="total" @change="getHasUser" />
    </el-card>
    <!-- 抽屉结构：添加用户 -->
    <el-drawer v-model="drawer">
      <!-- 标题（动态 -->
      <template #header>
        <h4>{{ userParams.id ? '编辑用户' : '添加用户' }}</h4>
      </template>
      <template #default>
        <el-form :model="userParams" :rules="rules" ref="formRef">
          <el-form-item label="用户姓名" prop="username">
            <el-input placeholder="请输入用户姓名" v-model="userParams.username"></el-input>
          </el-form-item>
          <el-form-item label="用户昵称" prop="name">
            <el-input placeholder="请输入用户昵称" v-model="userParams.name"></el-input>
          </el-form-item>
          <el-form-item label="用户密码" prop="password" v-if="!userParams.id">
            <el-input placeholder="请输入用户密码" v-model="userParams.password"></el-input>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="cancel">取消</el-button>
          <el-button type="primary" @click="save">确定</el-button>
        </div>
      </template>
    </el-drawer>
    <!-- 抽屉结构：分配角色 -->
    <el-drawer v-model="drawer1">
      <template #header>
        <h4>分配角色（职位）</h4>
      </template>
      <template #default>
        <el-form>
          <el-form-item label="用户姓名">
            <el-input v-model="userParams.username" :disabled="true"></el-input>
          </el-form-item>
          <el-form-item label="职位列表">
            <el-checkbox @change="handleCheckAllChange" v-model="checkAll" :indeterminate="isIndeterminate">
              全选
            </el-checkbox>
            <el-checkbox-group v-model="userRole" @change="handleCheckedRolesChange">
              <el-checkbox v-for="(role, index) in allRole" :key="index" :label="role" :value="role">
                {{ role.roleName }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="drawer1 = false">取消</el-button>
          <el-button type="primary" @click="roleConfirm">确定</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import useLayoutSettingStore from '@/store/modules/setting'
import { ref, onMounted, reactive, nextTick } from 'vue'
import { reqUserInfo, reqAddOrUpdateUser, reqAllRole, reqSetUserRole, reqRemoveUser,reqRemoveBatchUser } from '@/api/acl/user/index'
import type { UserResponseData, Records, User, AllRoleResponseData, AllRole, SetRoleData } from '@/api/acl/user/type'
import { ElMessage } from 'element-plus'
// 组件逻辑
let pageOn = ref<number>(1)
let pageSize = ref<number>(5)
let total = ref<number>(0)
let userArr = ref<Records>([])
//抽屉数据
let drawer = ref<boolean>(false)
let drawer1 = ref<boolean>(false)
// 收集用户输入关键字
let keyword = ref<string>('')
//收集用户 
let userParams = reactive<User>({
  username: '',
  name: '',
  password: '',
})
let formRef = ref<any>()
//复选框
const checkAll = ref(false)
const isIndeterminate = ref(true)
//存储分配角色返回的数据
let allRole = ref<AllRole>([])
let userRole = ref<AllRole>([])
//数据存储批量删除的用户id
let selectionArr = ref<User[]>([])
//仓库
const settingStore = useLayoutSettingStore()
onMounted(() => {
  getHasUser()
})
//获取全部用户 的方法
const getHasUser = async () => {
  const result: UserResponseData = await reqUserInfo(pageOn.value, pageSize.value, keyword.value)
  if (result.code == 200) {
    total.value = result.data.total
    userArr.value = result.data.records
  }
}
//添加用户按钮的 事件回调
const addUser = () => {
  drawer.value = true
  Object.assign(userParams, {
    id: 0,
    username: '',
    name: '',
    password: '',
  })
  nextTick(() => {
    formRef.value.clearValidate()
  })
}
//更新已有用户信息按钮 的时间回调
const updateUser = (row: User) => {
  drawer.value = true
  Object.assign(userParams, row)

  nextTick(() => {
    formRef.value.clearValidate()
  })

}
//保存按钮 事件回调（2种）
const save = async () => {
  //先判断表单校验是否符合条件
  await formRef.value.validate()
  const result: any = await reqAddOrUpdateUser(userParams)
  console.log(result);

  if (result.code == 200) {
    drawer.value = false
    ElMessage({ type: 'success', message: userParams.id ? '更新成功' : '添加成功' })
    getHasUser()
    window.location.reload()
  } else {
    drawer.value = false
    ElMessage({ type: 'error', message: userParams.id ? '更新失败' : '添加失败' })
  }
}
//取消按钮的 事件回调
const cancel = () => {
  drawer.value = false
}
//自定义规则对象
const validateUsername = (_rule: any, value: any, callback: any) => {
  if (value.trim().length >= 5) {
    callback()
  } else {
    callback(new Error('用户名字至少五位'))
  }
}
const validateName = (_rule: any, value: any, callback: any) => {
  if (value.trim().length >= 5) {
    callback()
  } else {
    callback(new Error('用户名字至少五位'))
  }
}
//表单校验规则
const rules = {
  username: [{
    required: true,
    trigger: 'blur',
    validator: validateUsername
  }],
  name: [{
    required: true,
    trigger: 'blur',
    validator: validateName
  }],
  password: [{
    required: () => !userParams.id,
    trigger: 'blur',
    min: 6, max: 24, message: '密码的长度不少于六位',
  }]
}
//分配角色按钮 的回调事件
const setRole = async (row: User) => {
  Object.assign(userParams, row)
  const result: AllRoleResponseData = await reqAllRole(row.id as number)
  if (result.code == 200) {
    allRole.value = result.data.allRolesList
    userRole.value = result.data.assignRoles
    drawer1.value = true
  }

}
//复选框事件回调
const handleCheckAllChange = (val: boolean) => {
  userRole.value = val ? allRole.value : []
  isIndeterminate.value = false
}
//复选框change事件
const handleCheckedRolesChange = (value: AllRole) => {
  const checkedCount = value.length
  checkAll.value = checkedCount === allRole.value.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < allRole.value.length

}
//分配角色的确定按钮的 回调
const roleConfirm = async () => {
  const data: SetRoleData = {
    userId: userParams.id as number,
    roleIdList: userRole.value.map(item => {
      return item.id as number
    })
  }
  const result = await reqSetUserRole(data)
  console.log(result);
  if (result.code == 200) {
    drawer1.value = false
    ElMessage({ type: 'success', message: '分配职务成功' })
    getHasUser()
  }

}
//删除账号 事件回调
const deleteUser=async(userId:number)=> {
  const result:any = await  reqRemoveUser(userId)
  if(result.code == 200) {
    ElMessage({type:'success',message:'删除成功'})
    getHasUser()
  }else {
    ElMessage({type:'error',message:'删除失败'})
  }
}
//table复选框勾选时 事件
const selectionChange = (value:any)=>{
  selectionArr.value = value
}
//批量删除按钮的回调
const deleteSelectionUser = async()=>{
  const idList:any = selectionArr.value.map(item=>{
    return item.id as number
  })
  const result = await reqRemoveBatchUser(idList)
  console.log(result);
  
}
//搜索按钮
const search = ()=>{
  getHasUser()
  keyword.value = ''
}
//重置按钮
const reset = ()=>{
  settingStore.refresh = !settingStore.refresh
}
</script>

<style scoped>
/* 样式 */
/* 默认搜索样式挨着所有框，添加样式两边分布 */
/* .form{
  display: flex;
  justify-content: space-between;
  align-items: center;
} */
</style>