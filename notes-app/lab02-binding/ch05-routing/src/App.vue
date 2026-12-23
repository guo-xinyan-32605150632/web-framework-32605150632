<template>
  <div class="container">
    <h2>ch05-routing | 第 5 章实验台</h2>
    <p class="sub-title">第 05 课（5.1—5.6）：路由——地址栏变，组件换，页面不刷新</p>

    <nav class="nav">
      <RouterLink to="/home">首页</RouterLink>
      <RouterLink to="/about">关于</RouterLink>
      <RouterLink to="/userlist">用户列表</RouterLink>
      <RouterLink to="/center">用户中心</RouterLink>
      <RouterLink :to="{name:'home'}">命名路由</RouterLink>
      <button @click="goAbout">编程式导航</button>
      <RouterLink :to="{path:'/search', query:{kw:'vue'}}">搜索</RouterLink>
    </nav>

    <div class="info-bar">
      当前地址：{{ $route.path }} | 登录态：{{ hasToken ? '已登录' : '未登录' }}（守卫看 token）
    </div>

    <RouterView />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const hasToken = !!localStorage.getItem('token')
const goAbout = () => {
  router.push('/about')
}
</script>

<style scoped>
.container {
  width: 95%;
  max-width: 1000px;
  margin: 20px auto;
  text-align: center;
}
.sub-title{
  color:#666;
  margin-bottom:16px;
}
.nav {
  margin:12px 0;
  display: flex;
  gap: 24px;
  justify-content: center;
  align-items: center;
  font-size:15px;
}
.nav a, .nav button {
  color:#333;
  text-decoration:none;
  cursor:pointer;
  border: none;
  background: transparent;
  font-size:15px;
}
.info-bar {
  font-size:14px;
  color:#666;
  padding:6px 10px;
  background:#f5f5f5;
  border-radius:4px;
  margin:8px 0;
}
.page-card{
  padding:16px;
  border:1px solid #eee;
  border-radius:6px;
  margin-top:10px;
}
.sub-card{
  padding:16px;
  background:#fffbeb;
  border-radius:6px;
  margin-top:10px;
}
</style>