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
            {{num}}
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
  mounted : function(){
    // 过3秒钟图片轮换
    this.timer = setInterval(this.next,3000);
  }
}
</script>
<style lang="scss" scoped>
  #box {
    position: relative;/*设置相对定位*/
    width: 100%;/*设置宽度*/
    height: 455px;/*设置高度*/
    background: #fff;/*设置背景颜色*/
    border-radius: 5px;/*设置圆角边框*/
  }
  #box .list {
    position: relative;/*设置相对定位*/
    height: 455px;/*设置高度*/
  }
  @media only screen and (min-width: 1450px){
    #box .list li {
      width: 50%;/*设置宽度*/
      height: 50%;/*设置高度*/
      margin: auto;/*设置外边距*/
      margin-top: 0;/*设置上外边距*/
      position: absolute;/*设置绝对定位*/
      top: 0; /*设置到父元素顶端的距离*/
      left: 0; /*设置到父元素左端的距离*/
      bottom: 0; /*设置到父元素底端的距离*/
      right: 0;/*设置到父元素右端的距离*/
    }
    #box .count {
      position: absolute;/*设置绝对定位*/
      left: 900px;/*设置到父元素左端的距离*/
      bottom: 5px;/*设置到父元素底端的距离*/
    }
  }
  @media  screen and (min-width: 800px) and (max-width: 1450px){
    #box .list li {
      width: 50%;/*设置宽度*/
      height: 50%;/*设置高度*/
      margin: auto;/*设置外边距*/
      margin-top: 0;/*设置上外边距*/
      position: absolute;/*设置绝对定位*/
      top: 0; /*设置到父元素顶端的距离*/
      left: -100px; /*设置到父元素左端的距离*/
      bottom: 0; /*设置到父元素底端的距离*/
      right: 0;/*设置到父元素右端的距离*/
    }
    #box .list li img{
      width: 120%;/*设置宽度*/
    }
    #box .count {
      position: absolute;/*设置绝对定位*/
      left: 700px;/*设置到父元素左端的距离*/
      bottom: 5px;/*设置到父元素底端的距离*/
    }
  }
  @media  screen and (max-width: 400px){
    #box{
      display: none;/*设置元素隐藏*/
    }
  }
  #box .list li.current {
    opacity: 1;/*设置元素完全不透明*/
  }
  #box .count li {
    color: #fff;/*设置文字颜色*/
    float: left;/*设置左浮动*/
    width: 20px;/*设置宽度*/
    height: 20px;/*设置高度*/
    line-height: 20px;/*设置行高*/
    text-align: center;/*设置文本居中显示*/
    cursor: pointer;/*设置鼠标光标形状*/
    margin-right: 5px;/*设置右外边距*/
    overflow: hidden;/*设置溢出部分隐藏*/
    background: #6D6B6A;/*设置背景颜色*/
    opacity: 0.7;/*设置不透明度*/
    border-radius: 20px;/*设置圆角边框*/
  }
  #box .count li.current {
    color: #fff;/*设置文字颜色*/
    opacity: 0.7;/*设置不透明度*/
    font-weight: 700;/*设置文字粗细*/
    background: #f60;/*设置背景颜色*/
    transition:all .6s ease;/*设置过渡效果*/
  }
  /* 设置过渡属性 */
  .fade-enter-active, .fade-leave-active{
    transition: all 1s;
  }
  .fade-enter, .fade-leave-to{
    opacity: 0;
  }
</style>
