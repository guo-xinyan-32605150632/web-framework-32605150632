import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import UserList from '../views/UserList.vue'
import UserDetail from '../views/UserDetail.vue'
import UserCenter from '../views/UserCenter.vue'
import Orders from '../views/Orders.vue'
import Profile from '../views/Profile.vue'
import Search from '../views/Search.vue'
import Login from '../views/Login.vue'
import NotFound from '../views/NotFound.vue'

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
  { path: '/userlist', name: 'userlist', component: UserList },
  // 动态路由
  { path: '/user/:id', name: 'userdetail', component: UserDetail },
  // 嵌套路由 用户中心
  {
    path: '/center',
    name: 'center',
    component: UserCenter,
    redirect: '/center/orders',
    children: [
      { path: 'orders', component: Orders },
      { path: 'profile', component: Profile }
    ]
  },
  { path: '/search', name: 'search', component: Search },
  { path: '/login', name: 'login', component: Login },
  // 404 通配路由，放最后！
  { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  // 访问会员中心，没有token去登录页
  if (to.path.startsWith('/center') && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
