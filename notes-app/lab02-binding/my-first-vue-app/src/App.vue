<template>
  <div id="app">
    <NoteCard />
  </div>
</template>

<script>
import NoteCard from './components/NoteCard.vue'

export default {
  name: 'App',
  components: {
    NoteCard
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  background-color: #f7f9fa;
}
#app {
  min-height: 100vh;
  padding:12px;
}
</style>