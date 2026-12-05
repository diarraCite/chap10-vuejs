import { createRouter, createWebHistory } from 'vue-router'
import DepartmentList from '@/components/departments/DepartmentList.vue'
import UpdateDepartment from '@/components/departments/UpdateDepartment.vue'
import DepartmentDetails from '@/components/departments/DepartmentDetails.vue'
import AddDepartment from '@/components/departments/AddDepartment.vue'
import AddUser from '@/components/users/AddUser.vue'
import UserList from '@/components/users/UserList.vue'
import UpdateUser from '@/components/users/UpdateUser.vue'
import UserDetails from '@/components/users/UserDetails.vue'
import Login from '@/components/auth/Login.vue'
import AddRoleToUser from '@/components/users/AddRoleToUser.vue'
import UserListBis from '@/components/users/UserListBis.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'department-list',
      component: DepartmentList,
      alias: '/departments'
    },
    {
      path: '/departments/:id/edit',
      name: 'update-department',
      component: UpdateDepartment,
    },
    {
      path: '/departments/:id/details',
      name: 'department-details',
      component: DepartmentDetails,
    },
    {
      path: '/departments/add',
      name: 'department-add',
      component: AddDepartment,
    },
    // {
    //   path: '/users/:id/edit',
    //   name: 'user-update',
    //   component: UpdateUser,
    // },
    {
      path: '/users',
      name: 'user-list',
      // component: UserList,
      component:UserListBis,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/users/:id?/add-or-update',
      name: 'user-add',
      component: AddUser,
      // meta:{
      //   requiresAuth:true,
      //   // role:"admin"
      // }
    },
    {
      path: '/users/:id/details',
      name: 'user-details',
      component: UserDetails,
        meta:{
        requiresAuth:true,
        role:"admin"
      }
    },
    {
      path: '/users/:id/roles',
      name: 'user-roles',
      component: AddRoleToUser,
        meta:{
        requiresAuth:true,
        role:"admin"
      }
    },
    {
      path: '/login',
      name: 'user-login',
      component: Login,
    },
  ],
})

export default router
