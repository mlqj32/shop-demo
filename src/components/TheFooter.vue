<template>
  <div class="footer ">
    <div class="footer-hd ">
      <p style="padding-left: 46%;">
        <b>|</b>
        <a href="javascript:void(0)" @click="show">回到顶部</a>
        <b>|</b>
      </p>
    </div>
    <div class="footer-bd ">
      <p style="padding-left: 40%;cursor: pointer;">
        <em>&copy;面灵气酱  Vue期末作业</em>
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
