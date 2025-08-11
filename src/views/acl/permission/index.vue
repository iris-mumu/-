<template>
  <div>
    <el-table style="width: 100%; margin-bottom: 20px" row-key="id" :data="permisstionArr" border>
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="code" label="权限值" />
      <el-table-column prop="updateTime" label="修改时间" />
      <el-table-column prop="address" label="操作">
        <!-- row已有的菜单对象｜按钮对象的数据 -->
        <template v-slot="{ row }">
          <el-button type="primary" size="small" :disabled="row.level == 4 ? true : false"
            @click="addPermisstion(row)">{{ row.level == 3 ? '添加功能' : '添加菜单'
            }}</el-button>
          <el-button type="primary" size="small" :disabled="row.level == 1 ? true : false"
            @click="updatePermisstion(row)">编辑</el-button>
          <el-popconfirm :title="`确定要删除${row.name}菜单吗?`" width="240" @confirm="deleteMenu(row.id)">
            <template #reference>
              <el-button type="primary" size="small" :disabled="row.level == 1 ? true : false"
            >删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <!--对话框--编辑或新增 -->
    <el-dialog v-model="dialogVisible" :title="menuDate.id ? '更新菜单' : '添加菜单'" width="500">
      <!-- 表单 收集数据 -->
      <el-form>
        <el-form-item label="名称">
          <el-input placeholder="请输入菜单名称" v-model="menuDate.name"></el-input>
        </el-form-item>
        <el-form-item label="权限">
          <el-input placeholder="请输入权限名称" v-model="menuDate.code"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="save">
            确定
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { reqAllPermisson, reqAddOrUpdateMenu, reqRemoveMenu } from '@/api/acl/menu/index'
import type { MenuParams, PermissionList, PermissionResponsData, Permission } from '@/api/acl/menu/type'
import { ElMessage } from 'element-plus'
// 组件逻辑
let permisstionArr = ref<PermissionList>([])
let dialogVisible = ref<boolean>(false)
let menuDate = reactive<MenuParams>({
  level: 0,
  code: '',
  name: '',
  pid: 0
})
onMounted(() => {
  getHasPermisstion()
})
//获取已有的菜单
const getHasPermisstion = async () => {
  const result: PermissionResponsData = await reqAllPermisson()
  if (result.code == 200) {
    permisstionArr.value = result.data
  }

}
//添加菜单 事件回调
const addPermisstion = (row: Permission) => {
  Object.assign(menuDate, {
    level: 0,
    code: '',
    name: '',
    pid: 0,
    id: 0
  })
  dialogVisible.value = true
  menuDate.level = row.level + 1
  menuDate.pid = row.id
}
//更新菜单 事件回调
const updatePermisstion = (row: Permission) => {
  dialogVisible.value = true
  Object.assign(menuDate, row)
}
//确定按钮 保存事件
const save = async () => {
  const result: any = await reqAddOrUpdateMenu(menuDate)
  if (result.code == 200) {
    dialogVisible.value = false
    getHasPermisstion()
    ElMessage({ type: 'success', message: menuDate.id ? '更新成功' : '添加成功' })
  }
}
//删除菜单 按钮的事件回调
const deleteMenu = async(id: number) => {
  const result = await reqRemoveMenu(id)
  if(result.code == 200){
    ElMessage({type:'success',message:'删除成功'})
    getHasPermisstion()
  }
}
</script>

<style scoped>
/* 样式 */
</style>