<template>
  <div class="introduce">
    <ShopinfoBrowse/><ShopinfoIntroduce/>
  </div>
</template>

<script>
// @是/src的别名
import ShopinfoBrowse from '@/views/shopinfo/ShopinfoBrowse'
import ShopinfoIntroduce from '@/views/shopinfo/ShopinfoIntroduce'

export default {
  name: 'ShopinfoRelated',
  components: {
    ShopinfoBrowse,
    ShopinfoIntroduce
  }
}
</script>
<style src="@/assets/css/optstyle.css" scoped></style>
<style src="@/assets/css/infoStyle.css" scoped></style>
