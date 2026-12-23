<template>
  <div class="page-card">
    <h3>🔍 搜索结果</h3>
    <p>关键词：{{ $route.query.kw }}（来自 $route.query.kw）</p>
    <p>地址栏 #/search?kw=vue ——query参数明晃晃挂在问号后面，刷新也不丢。</p>
    <p><RouterLink :to="{path:'/search', query:{kw:'vue'}}">← 回驾驶舱再传一个</RouterLink></p>
  </div>
</template>