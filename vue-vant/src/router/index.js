import { createRouter, createWebHashHistory ,createWebHistory } from 'vue-router'
import main from '../views/main.vue'
import App from '../App.vue'
import login from '../views/Login.vue'
import menu from '../views/menu.vue'
import time from '../views/tim.vue'
import personage from '../views/Personage.vue'
import malfuntion from '../views/malfuntion.vue'
import jsmain  from '../views/jsmain.vue' 
import jsroom  from '../views/jsRoom.vue'

import times from '../views/tim.vue'
import personages from '../views/Personage.vue'
import malfuntions from '../views/malfuntion.vue'


// 定义 isAuthenticated 函数
function isAuthenticated() {
  return !!localStorage.getItem('token'); // 示例：检查是否存在 token
}


const router = createRouter({

  // history: createWebHistory(import.meta.env.BASE_URL),
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'login',
      component: login,
       
    },
    {
      path: '/jsmain',
      component: jsmain,
      redirect: '/jsmain/jsroom',
      meta: { requiresAuth: true },
      children: [
        {
          path: 'jsroom',
          name: 'jsroom',
          component: jsroom,
          
        },
        {
          path: 'times',
          name: 'times',
          component: times,
         
        },
        {
          path: 'malfuntions',
          name: 'malfuntions',
          component: malfuntions,
         
        },
        {
          path: 'personages',
          name: 'personages',
          component: personages,
         
        }

      ]
    },
    {
      path: '/main',
      component: main,
      redirect: '/main/menu',
      meta: { requiresAuth: true },
      children: [
        {
          path: 'menu',
          name: 'menu',
          component: menu,
          meta: { requiresAuth: false },
        },
        {
          path: 'time',
          name: 'time',
          component: time,
          meta: { requiresAuth: false },
        },
        {
          path: 'malfuntion',
          name: 'malfuntion',
          component: malfuntion,
          meta: { requiresAuth: false },
        },
        {
          path: 'personage',
          name: 'personage',
          component: personage,
          meta: { requiresAuth: false },
        }
      ]
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
  ],
})


// 添加导航守卫
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

  if (requiresAuth && !isAuthenticated()) {
    // 如果需要认证且用户未登录，则重定向到登录页面
    next({ name: 'login' });
  } else {
    next( ); // 否则继续导航
  }
});

export default router
