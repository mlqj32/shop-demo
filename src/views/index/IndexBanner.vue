<template>
  <div class="banner">
    <div class="mr-slider mr-slider-default scoll" data-mr-flexslider id="demo-slider-0">
      <div id="box">
        <ul id="imagesUI" class="list">
          <transition-group name="fade" tag="div">
          <li v-for="(v,i) in banners" :key="v" v-show="(i+1)==index?true:false"><img :src="v"></li>
          </transition-group>
        </ul>
        <ul id="btnUI" class="count">
          <li v-for="num in 4" :key="num" @mouseover='change(num)' :class='{current:num==index}'>
            <button type="button" @click="change(num)" :aria-label="'切换到第'+num+'张广告'">{{num}}</button>
          </li>
        </ul>
      </div>
    </div>
    <div class="clear"></div>
  </div>
</template>

<script>
export default {
  name: 'IndexBanner',
  data : function(){
    return {
      banners : [//广告图片数组
          require('@/assets/images/ad1.png'),
          require('@/assets/images/ad2.png'),
          require('@/assets/images/ad3.png'),
          require('@/assets/images/ad4.png')
      ],
      index : 1,// 图片的索引
      flag : true,
      timer : '',// 定时器ID
    }
  },
  methods : {
    next : function(){
      // 下一张图片，图片索引为4时返回第一张
      this.index = this.index + 1 == 5 ? 1 : this.index + 1;
    },
    change : function(num){
      // 鼠标移入按钮切换到对应图片
      if(this.flag){
        this.flag = false;
        // 过1秒钟后可以再次移入按钮切换图片
        setTimeout(()=>{
          this.flag = true;
        },1000);
        this.index = num;// 切换为选中的图片
        clearTimeout(this.timer);// 取消定时器
        // 过3秒钟图片轮换
        this.timer = setInterval(this.next,3000);
      }
    }
  },
  beforeUnmount() { clearInterval(this.timer); },
  mounted : function(){
    // 过3秒钟图片轮换
    this.timer = setInterval(this.next,3000);
  }
}
</script>
<style scoped>
.banner { min-width: 0; height: 100%; }
#demo-slider-0 { margin: 0; border: 0; box-shadow: none; height: 100%; background: #faf6f0; }
#box { position: relative; width: 100%; height: 100%; min-height: 250px; overflow: hidden; }
#box .list, #box .list > div { margin: 0; width: 100%; height: 100%; }
#box .list li { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; }
#box .list img { display: block; width: 100%; height: 100%; object-fit: contain; }
#box .count { position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; margin: 0; z-index: 2; }
#box .count button { display: block; border: 0; width: 28px; height: 28px; border-radius: 50%; color: white; background: #555b; cursor: pointer; }
#box .count .current button { background: #d2364c; }
.fade-enter-active,.fade-leave-active { transition: opacity .5s; }
.fade-enter-from,.fade-leave-to { opacity: 0; }
@media(max-width:760px) { #box { min-height: 0; aspect-ratio: 1.7; } }
</style>
