<template>
  <div>
    <div class="res-banner">
      <div class="res-main">
        <div class="login-banner-bg"><span></span><img src="@/assets/images/big.jpg"/></div>
        <div class="login-box" style="height: 82%;">
          <div class="mr-tabs" id="doc-my-tabs">
            <h3 class="title">注册</h3>
            <div class="mr-tabs-bd">
              <div class="mr-tab-panel mr-active">
                <form method="post">
                  <div class="user-email">
      
                    <input type="email" v-model="email" id="email" placeholder="请输入邮箱" style="outline: 0px;">
                  </div>
                  <div class="user-pass">

                    <input type="password" v-model="password" id="password" placeholder="设置密码" style="outline: 0px;">
                  </div>
                  <div class="user-pass">
      
                    <input type="password" v-model="passwordRepeat" id="passwordRepeat" placeholder="确认密码" style="outline: 0px;">
                  </div>
                  <div class="user-pass">
                    <input type="text" v-model="tel" id="tel" placeholder="请输入手机号" style="outline: 0px;">
                  </div>
                </form>
                <div class="login-links">
                  <label for="reader-me" style="cursor: pointer;">
                    <input id="reader-me" type="checkbox" v-model="checked"> 我已阅读并同意<span style="color: blue">《服务协议》</span>
                  </label>
                  <a href="javascript:void(0)" @click="show" class="mr-fr">登录</a>
                </div>
                <div class="mr-cf">
                  <input type="submit" name="" :disabled="!checked" @click="mr_verify" value="确认注册" style="outline: none;" class="mr-btn mr-btn-primary mr-btn-sm mr-fl">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <RegisterBottom/>
  </div>
</template>

<script>
  import RegisterBottom from '@/views/register/RegisterBottom'//引入组件
  export default {
    name : 'RegisterHome',
    components : {
      RegisterBottom//注册组件
    },
    data: function(){
      return {
        checked:false,//是否同意注册协议复选框
        email:'',//电子邮箱
        password:'',//密码
        passwordRepeat:'',//确认密码
        tel:''//手机号
      }
    },
    methods: {
      mr_verify: function () {
        //获取表单对象
        var email=this.email;
        var password=this.password;
        var passwordRepeat=this.passwordRepeat;
        var tel=this.tel;
        //验证表单元素是否为空
        if(email==='' || email===null){
          alert("邮箱不能为空！");
          return;
        }
        if(password==='' || password===null){
          alert("密码不能为空！");
          return;
        }
        if(passwordRepeat==='' || passwordRepeat===null){
          alert("确认密码不能为空！");
          return;
        }
        if(tel==='' || tel===null){
          alert("手机号码不能为空！");
          return;
        }
        if(password!==passwordRepeat){
          alert("密码设置前后不一致！");
          return;
        }
        //验证邮件格式
        var apos = email.indexOf("@")
        var dotpos = email.lastIndexOf(".")
        if (apos < 1 || dotpos - apos < 2) {
          alert("邮箱格式错误！");
          return;
        }
        //验证手机号格式
        if(isNaN(tel)){
          alert("手机号请输入数字！");
          return;
        }
        if(tel.length!==11){
          alert("手机号必须是11位数字！");
          return;
        }
        alert('注册成功！');
        this.$router.push({name:'home'});//跳转到主页
      },
      show: function () {
        this.$router.push({name:'login'});//跳转到登录页面
      }
    }
  }
</script>
<style src="@/assets/css/login.css" scoped></style>
·····