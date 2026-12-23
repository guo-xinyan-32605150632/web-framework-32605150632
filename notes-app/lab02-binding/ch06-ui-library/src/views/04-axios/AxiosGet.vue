<template>
  <div>
    <div class="card">
      <h2>GET 请求：拿一本书回来</h2>
      <p class="muted">
        点按钮 → axios 向 <code>http://localhost:3001/books</code> 发 GET 请求
        then 里把 <code>res.data</code> 存进 data → 页面自动更新
      </p>
      <button @click="loadBooks">
        {{ loaded ? '重新请求' : '发 GET 请求' }}
      </button>

      <div v-if="loaded" class="console">
        GET {{ url }}
        <div>响应状态：{{ status }}（200 = 成功）</div>
        <div>拿回 {{ books.length }} 本书</div>
        <span v-for="b in books" :key="b.id">
          {{ b.name }} — {{ b.author }} — {{ b.price }}
        </span>
      </div>
      <div v-else class="console">
        还没发请求 — json-server 开了吗？3001 端口
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'AxiosGetvue',
  data() {
    return {
      loaded: false,
      url: 'http://localhost:3001/books',
      status: '',
      books: []
    }
  },
  methods: {
    async loadBooks() {
      const res = await axios.get(this.url)
      this.status = res.status
      this.books = res.data
      this.loaded = true
    }
  }
}
</script>
<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  margin: 12px 0;
}
.muted {
  color: #666;
  font-size: 14px;
}
.console {
  background: #222;
  color: #0f0;
  padding: 6px;
  border-radius: 4px;
  font-family: monospace;
}
span {
  display: block;
  margin: 4px 0;
}
</style>