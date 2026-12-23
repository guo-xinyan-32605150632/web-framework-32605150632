<template>
  <div class="page-card">
    <h3>🧩 用户中心（外壳）</h3>
    <p>访问 /center/xxx 时我（外壳）不动，我肚子里的 router-view 换子组件——两级路由各管各的出口。</p>
    <div style="margin:10px 0;">
      <RouterLink to="/center/profile">个人资料</RouterLink>
    </div>
    <router-view></router-view>
  </div>
</template>