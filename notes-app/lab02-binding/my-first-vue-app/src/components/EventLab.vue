<template>
  <div class="event-lab">
    <h3>🎯 事件实验室（2.4 事件对象 · 2.5 事件修饰符）</h3>

    <!-- 获取方式一：不传参，方法首参自动是事件对象 -->
    <button @click="showEvent">打印事件对象（不传参）</button>
    <!-- 获取方式二：传参时用 $event 占位 -->
    <button @click="showEventArg($event, 66)">showEventArg($event, 66)（传参版）</button>
    <!-- 原生阻止默认行为（2.5 将用 .prevent 替代这种手动写法） -->
    <a href=" " @click="goVue">Vue 官网链接（手动 preventDefault）</a >

    <!-- 页面日志区：最新在上（Console 同步输出，便于展开完整对象） -->
    <ol class="logs">
      <li v-for="(item, index) in logs" :key="index">{{ item }}</li>
    </ol>
  </div>
</template>

<script>
export default {
  name: 'EventLab',
  data() {
    return { logs: [] }
  },
  methods: {
    log(msg) {
      this.logs.unshift(msg)          // 最新日志插到最前面
      console.log(msg)
    },
    showEvent(e) {                    // 不传参：首参就是事件对象
      this.log(`type=${e.type}｜target=<${e.target.tagName.toLowerCase()}>｜timeStamp=${Math.round(e.timeStamp)}ms`)
      console.log('完整事件对象：', e)   // 到 Console 展开看全貌！
    },
    showEventArg(e, number) {         // 传参版：模板里 $event 占位
      this.log(`传参版：target=<${e.target.tagName.toLowerCase()}>｜number=${number}`)
    },
    goVue(e) {
      e.preventDefault()              // 原生 API：阻止链接默认跳转
      this.log('手动 preventDefault() 阻止了跳转')
    }
  }
}
</script>