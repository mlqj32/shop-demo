<template>
  <div class="introduceMain">
    <div class="mr-tabs" data-mr-tabs>
      <ul class="mr-avg-sm-3 mr-tabs-nav mr-nav mr-nav-tabs">
        <li id="infoTitle" :class="{'mr-active':current=='ShopinfoDetails'}">
          <a @click="current='ShopinfoDetails'">
            <span class="index-needs-dt-txt">商品详情</span></a>
        </li>

        <li id="commentTitle" :class="{'mr-active':current=='ShopinfoComment'}">
          <a @click="current='ShopinfoComment'">
            <span class="index-needs-dt-txt">商品评价（99+）</span></a>
        </li>

        <li id="youLikeTitle" :class="{'mr-active':current=='ShopinfoLike'}">
          <a @click="current='ShopinfoLike'">
            <span class="index-needs-dt-txt">猜你喜欢</span></a>
        </li>
      </ul>
      <div class="mr-tabs-bd">
        <component :is="current"></component>
      </div>
    </div>
    <div class="clear"></div>

    <div class="footer ">
      <div class="footer-hd ">
        <p style="padding-left: 46%;">
          <b>|</b>
        <a href="#">回到顶部</a>
        <b>|</b>
        </p>
      </div>
      <div class="footer-bd ">
        <p style="padding-left: 40%;cursor: pointer;">
        <em>&copy;星薇Star  Vue期末作业</em>
      </p>
      </div>
    </div>
  </div>
</template>
<script>
  import ShopinfoDetails from '@/views/shopinfo/ShopinfoDetails'//引入组件
  import ShopinfoComment from '@/views/shopinfo/ShopinfoComment'//引入组件
  import ShopinfoLike from '@/views/shopinfo/ShopinfoLike'//引入组件
  export default {
    name: 'ShopinfoIntroduce',
    data: function(){
      return {
        current: 'ShopinfoDetails'	//当前显示组件
      }
    },
    components: {
      ShopinfoDetails,
      ShopinfoComment,
      ShopinfoLike
    },
    methods: {
      show: function () {
        this.$router.push({name:'home'});//跳转到主页
      }
    }
  }
</script>
<style src="@/assets/css/optstyle.css" scoped></style>
<style src="@/assets/css/infoStyle.css" scoped></style>
