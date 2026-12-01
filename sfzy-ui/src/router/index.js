import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
history: createWebHistory(import.meta.env.BASE_URL),
routes: [
    {
        path:'/',
        redirect:'/login',
    },
    {
        path:'/login',
        name:'login',
        component:()=>import('../views/Login.vue'),
    },
        {
        path:'/main',
        name:'main',
        component:()=>import('../views/main.vue'),
    }

],
})

router.beforeEach((to, from) => {
  // 1. 如果去的是登录页，直接放行
  if (to.path === '/login') {
    return true
  }
  
  // 2. 获取登录用户信息
  const userInfo = sessionStorage.getItem('userInfo')
  // 3. 如果没有用户信息，重定向到登录页
  if (!userInfo) {
    return '/login'
  }
  // 4. 有用户信息，默认放行
  return true
})
export default router