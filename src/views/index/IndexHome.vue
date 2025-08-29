<template>
  <div>
    <IndexNavMenu/><IndexBanner/><IndexShopMain/><TheFooter/>
  </div>
</template>

<script>
// @是/src的别名
import IndexNavMenu from '@/views/index/IndexNavMenu'
import IndexBanner from '@/views/index/IndexBanner'
import IndexShopMain from '@/views/index/IndexShopMain'
import TheFooter from '@/components/TheFooter'

export default {
  name: 'IndexHome',
  components: {
    IndexNavMenu,
    IndexBanner,
    IndexShopMain,
    TheFooter
  }
}
</script>
