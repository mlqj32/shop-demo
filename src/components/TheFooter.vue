<template>
  <div class="footer ">
    <div class="footer-hd ">
      <p style="text-align: center;">
        <b>|</b>
        <a href="javascript:void(0)" @click="show">回到顶部</a>
        <b>|</b>
      </p>
    </div>
    <div class="footer-bd ">
      <p style="text-align: center;cursor: pointer;">
        <em>&copy;星薇Star  Vue期末作业</em>
      </p>
    </div>
  </div>
</template>
<script>
  export default {
    methods: {
      show: function () {
        this.$router.push({name:'home'});//跳转到主页
      }
    }
  }
</script>
