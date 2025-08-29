import { createRouter, createWebHistory } from 'vue-router'
import IndexHome from '@/views/index/IndexHome.vue'
import ShopinfoHome from '@/views/shopinfo/ShopinfoHome.vue'
import ShopcartHome from '@/views/shopcart/ShopcartHome.vue'
import PayHome from '@/views/pay/PayHome.vue'
import LoginHome from '@/views/login/LoginHome.vue'
import RegisterHome from '@/views/register/RegisterHome.vue'

const routes = [
  {
      path: '/',
      name: 'home',
      component: IndexHome,
      meta: {
        title: '趣购商城'
      }
    },{
      path: '/shopinfo',
      name: 'shopinfo',
      component: ShopinfoHome,
      meta: {
        title: 'OPPO Reno9 新款拍照游戏手机'
      }
    },{
      path: '/shopcart',
      name: 'shopcart',
      component: ShopcartHome,
      meta: {
        title: '购物车'
      }
    },{
      path: '/pay',
      name: 'pay',
      component: PayHome,
      meta: {
        title: '支付'
      }
    },{
      path: '/login',
      name: 'login',
      component: LoginHome,
      meta: {
        title: '登录'
      }
    },{
      path: '/register',
      name: 'register',
      component: RegisterHome,
      meta: {
        title: '注册'
      }
    }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  //跳转页面后置顶
  scrollBehavior(to,from,savedPosition){
    if(savedPosition){
      return savedPosition;
    }else{
      return {top:0,left:0}
    }
  }
})
router.beforeEach((to, from, next) => {
  /* 路由发生变化时修改页面title */
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})
export default router
