import { createStore } from 'vuex'

export default createStore({
  state: {
    count: 0          // 第一处填空：初始值0
  },
  mutations: {
    increment(state) {
      state.count++   // 第二处填空：count++
    },
    decrement(state) {
      state.count--
    },
    reset(state) {
      state.count = 0
    }
  }
})