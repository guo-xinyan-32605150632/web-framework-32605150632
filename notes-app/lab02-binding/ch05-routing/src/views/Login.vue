<template>
  <div class="page-card">
    <h3>🔐 登录页</h3>
    <p>用户中心（/center）是"会员区"——没有 token 会被守卫拦到这里。</p>
    <p>当前登录状态：{{ token ? '已登录' : '未登录（无 token）' }}</p>
    <button @click="login">登录（写入 token 并去用户中心）</button>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const token = ref(localStorage.getItem('token'))
const login = ()=>{
  localStorage.setItem('token','abc123')
  router.push('/center')
}
</script>