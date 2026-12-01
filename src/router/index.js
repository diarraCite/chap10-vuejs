import { createRouter, createWebHistory } from 'vue-router'
import DepartmentList from '@/components/departments/DepartmentList.vue'
import UpdateDepartment from '@/components/departments/UpdateDepartment.vue'
import DepartmentDetails from '@/components/departments/DepartmentDetails.vue'
import AddDepartment from '@/components/departments/AddDepartment.vue'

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
    {
      path: '/departments/:id/edit',
      name: 'department-update',
      component: UpdateDepartment,
    },
  ],
})

export default router
