<template>
  <div class="page-card">
    <h3>💥 404 | 页面不存在</h3>
    <p>你访问的地址是：{{ $route.params.pathMatch }}</p>
    <p>路由表里从上往下找不到能匹配的规则，最后落到我这条通配符路由上。</p>
    <p><RouterLink to="/home">回首页</RouterLink></p>
  </div>
</template>