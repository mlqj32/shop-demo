<template>
  <div class="shopMainbg">
    <div class="shopMain" id="shopmain">
      <IndexRecommend/><IndexActivity/><IndexPhone/><IndexComputer/>
    </div>
  </div>
</template>

<script>
// @是/src的别名
import IndexRecommend from '@/views/index/IndexRecommend'
import IndexActivity from '@/views/index/IndexActivity'
import IndexPhone from '@/views/index/IndexPhone'
import IndexComputer from '@/views/index/IndexComputer'

export default {
  name: 'IndexShopMain',
  components: {
    IndexRecommend,
    IndexActivity,
    IndexPhone,
    IndexComputer
  }
}
</script>
