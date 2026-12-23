// ============================================================
// main.js —— ch06-ui-library 插件总线
// 任务时序：
//   任务 0  → 全量引入 Element Plus
//   任务 3  → 全量引入 Vant
//   任务 4  → 注释 Vant 全量，改为按需引入
//   任务 7  → 接入 Vuex
//   任务 8  → 接入 Pinia + 持久化插件
//
// 口诀：安装依赖只是拿到插件；app.use() 才是挂载生效
// ============================================================
import { createApp } from "vue";
import "./style.css";

// ------------------------------
// Element Plus
// ------------------------------
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

// Element Plus 全局图标
import * as ElementPlusIconsVue from "@element-plus/icons-vue";

// ------------------------------
// Vant（当前已切换按需引入）
// ------------------------------
// import Vant from "vant";
// import "vant/lib/index.css";

// ------------------------------
// 页面根组件 / 路由 / 状态管理
// ------------------------------
import App from "./App.vue";
import router from "./router";
import store from "./store";

// Pinia + 持久化插件
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

const app = createApp(App);

// 批量注册全部 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

// 挂载顺序
app.use(ElementPlus);
// app.use(Vant);
app.use(router);
app.use(store);

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);
app.use(pinia);

app.mount("#app");