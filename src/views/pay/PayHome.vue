<template>
  <div class="concent">
    <div class="paycont">
      <PayAddress/><PayLogistics/><PayPayment/><PayOrder/><PayBottom/>
    </div>
  </div>
</template>

<script>
  //引入组件
  import PayAddress from '@/views/pay/PayAddress'
  import PayLogistics from '@/views/pay/PayLogistics'
  import PayPayment from '@/views/pay/PayPayment'
  import PayOrder from '@/views/pay/PayOrder'
  import PayBottom from '@/views/pay/PayBottom'
  export default {
    name : 'PayHome',
    components : {
      PayAddress,
      PayLogistics,
      PayPayment,
      PayOrder,
      PayBottom
    }
  }
</script>
<style src="@/assets/css/cartstyle.css" scoped></style>
<style src="@/assets/css/jsstyle.css" scoped></style>
