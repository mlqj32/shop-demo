<template>
  <div>
  <div class="login-banner">
    <div class="login-main">
      <div class="login-banner-bg"><span></span><img src="@/assets/images/big.jpg"/></div>
      <div class="login-box" style="height: 65%;">
        <h3 class="title">登录</h3>
        <div class="clear"></div>
        <div class="login-form">
          <form>
            <div class="user-name">
              <input type="text" v-model="user" id="user" placeholder="请输入邮箱/手机号/用户名" style="outline: 0px;">
            </div>
            <div class="user-pass">
              <input type="password" v-model="password" id="password" placeholder="请输入密码" style="outline: 0px;">
            </div>
          </form>
        </div>
       
        <div class="mr-cf">
          <input type="submit" name="" value="登 录" @click="login" class="mr-btn mr-btn-primary mr-btn-sm" style="outline: 0;">
        </div>

        <div class="mr-cf">
          <input type="submit" name="" value="注 册" @click="show" class="mr-btn mr-btn-primary mr-btn-sm" style="background-color:coral; border-color: coral; outline: 0;">
        </div>
      </div>
    </div>
  </div>
  <LoginBottom/>
  </div>
</template>

<script>
  import {mapActions} from 'vuex'//引入mapActions
  import LoginBottom from '@/views/login/LoginBottom'//引入组件
  export default {
    name : 'LoginHome',
    components : {
      LoginBottom//注册组件
    },
    data: function(){
      return {
        user:null,//用户名
        password:null//密码
      }
    },
    methods: {
      ...mapActions([
        'loginAction'//this.loginAction()映射为this.$store.dispatch('loginAction')
      ]),
      login: function () {
        var user=this.user;           //获取用户名
        var password=this.password;  //获取密码
        if(user == null){
          alert('请输入用户名！');
          return false;
        }
        if(password == null){
          alert('请输入密码！');
          return false;
        }
        if(user!=='星薇Star' || password!=='123456' ){
          alert('您输入的账号或密码错误！');
          return false;
        }else{
          alert('登录成功！');
          this.loginAction(user);//触发action并传递用户名
          this.$router.push({name:'home'});//跳转到主页
        }
      },
      show: function () {
        this.$router.push({name:'register'});//跳转到注册页面
      }
    }
  }
</script>
<style src="@/assets/css/login.css" scoped></style>

