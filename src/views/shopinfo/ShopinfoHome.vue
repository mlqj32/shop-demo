<template>
  <div>
    <b class="line"></b>
      <div class="nav-table">
        <TheNav/>
      </div>
    <ShopinfoInfo/>
    <ShopinfoRelated/>
  </div>
</template>

<script>
// @是/src的别名
import TheNav from '@/components/TheNav'
import ShopinfoInfo from '@/views/shopinfo/ShopinfoInfo'
import ShopinfoRelated from '@/views/shopinfo/ShopinfoRelated'

export default {
  name: 'ShopinfoHome',
  components: {
    TheNav,
    ShopinfoInfo,
    ShopinfoRelated
  }
}
</script>

