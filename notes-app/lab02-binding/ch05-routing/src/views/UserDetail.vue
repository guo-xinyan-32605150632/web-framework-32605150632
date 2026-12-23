<template>
  <div class="page-card">
    <h3>🆔 用户详情</h3>
    <p>用户ID：{{ $route.params.id }}（来自 $route.params.id）</p>
    <p>从用户 1 直接点去用户 2：地址变了、参数也变了——但组件没有重新创建（看下面的观看次数）。</p>
    <p>本组件被复用观看了 {{ count }} 次（mounted 只跑一次；参数变化走 watch）</p>
    <p><RouterLink to="/userlist">← 返回用户列表</RouterLink></p>
  </div>
</template>
<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const count = ref(1)
onMounted(()=>{
  console.log('mounted只执行一次')
})
watch(()=>route.params.id, ()=>{
  count.value++
})
</script>