<template>
  <div id="app">
    <TheTop/>
    <router-view/>
  </div>
</template>
<script>
  import TheTop from '@/components/TheTop'
  export default {
    name: 'app',
    components: {
      TheTop
    }
  }
</script>
<style lang="scss">
@import "./assets/css/basic.css";
@import "./assets/css/admin.css";
@import "./assets/css/demo.css";
@import "./assets/css/hmstyle.css";
@import "./assets/css/responsive.css";
</style>