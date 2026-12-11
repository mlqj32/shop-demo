<template>
  <div class="store-hero">
      <!--全部分类 -->
      <div id="nav" class="navfull">
        <div class="area clearfix">
          <div class="category-content" id="guide_2">
            <div class="category">
              <ul class="category-list" id="js_climit_li">
                <li class="appliance js_toggle relative" v-for="(v,i) in data" :key="i" @mouseover="mouseOver(i)" @mouseout="mouseOut(i)">
                  <div class="category-info">
                    <h3 class="category-name b-category-name"><i><img :src="v.url"></i><a class="ml-22" :title="v.bigtype">{{v.bigtype}}</a></h3>
                    <em>&gt;</em></div>
                  <div class="menu-item menu-in top" >
                    <div class="area-in">
                      <div class="area-bg">
                        <div class="menu-srot">
                          <div class="sort-side">
                            <dl class="dl-sort" v-for="v in v.smalltype" :key="v">
                              <dt><span >{{v.name}}</span></dt>
                              <dd v-for="v in v.goods" :key="v"><a href="javascript:void(0)"><span>{{v}}</span></a></dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <b class="arrow"></b>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>


      <slot/>
      <!--右侧导航 -->

      <div class="marqueen">
        <span class="marqueen-title">欢迎！</span>
        <div class="demo">
          <ul>
            <div class="mod-vip">
              <div class="m-baseinfo">
                <a href="javascript:void(0)">
                  <img src="@/assets/images/getAvatar.do.jpg">
                </a>
                <em>
                  <a href="javascript:void(0)"><p>趣购用户</p></a>
                </em>
              </div>
              <div class="member-logout">
                <a class="mr-btn-warning btn" href="javascript:void(0)" @click="show('login')">登录</a>
                <a class="mr-btn-warning btn" href="javascript:void(0)" @click="show('register')">注册</a>
              </div>
        
              <div class="clear"></div>
            </div>
            <li class="title-first"><a href="javascript:void(0)">
              <span>[特惠]</span>精选好货你值得拥有
            </a></li>
            <li class="title-first"><a href="javascript:void(0)">
              <span>[公告]</span>吃货狂欢爆款买一送一
            </a></li>
            <li><a href="javascript:void(0)"><span>[特惠]</span>智能家居开启精致生活</a></li>
            <li><a href="javascript:void(0)"><span>[公告]</span>以旧换新至高立减1000</a></li>
            <li><a href="javascript:void(0)"><span>[特惠]</span>手机电脑数码超低价格</a></li>
          </ul>
          <img src="@/assets/images/advTip.jpg"/>
        </div>
      </div>
      <div class="clear"></div>
    </div>
</template>

<script>
import data from '@/assets/js/data.js';//导入数据
export default {
	name: 'IndexMenu',
	data: function(){
		return {
			data: data
		}
	},
	methods: {
		mouseOver: function (i){
			var obj=document.getElementsByClassName('appliance')[i];
			obj.className="appliance js_toggle relative hover";   //设置当前事件对象样式
			var menu=obj.childNodes;            //寻找该事件子节点（商品子类别）
			menu[1].style.display='block';           //设置子节点显示
		},
		mouseOut: function (i){
			var obj=document.getElementsByClassName('appliance')[i];
			obj.className="appliance js_toggle relative";  //设置当前事件对象样式
			var menu=obj.childNodes;         //寻找该事件子节点（商品子类别）
			menu[1].style.display='none';      //设置子节点隐藏
        },
        show: function (value) {
          this.$router.push({name:value})
        }
	}
}
</script>
