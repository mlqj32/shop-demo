<template>
  <div>
    <IndexNavMenu/><IndexShopMain/><TheFooter/>
  </div>
</template>

<script>
// @是/src的别名
import IndexNavMenu from '@/views/index/IndexNavMenu'
import IndexShopMain from '@/views/index/IndexShopMain'
import TheFooter from '@/components/TheFooter'

export default {
  name: 'IndexHome',
  components: {
    IndexNavMenu,
    IndexShopMain,
    TheFooter
  }
}
</script>
