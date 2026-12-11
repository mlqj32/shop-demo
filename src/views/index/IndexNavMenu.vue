<template>
  <div class="shopNav">
    <div class="slideall">
      <TheNav/>
      <IndexMenu><IndexBanner/></IndexMenu>
    </div>
  </div>
</template>

<script>
import IndexBanner from '@/views/index/IndexBanner';
import TheNav from '@/components/TheNav';
import IndexMenu from '@/views/index/IndexMenu';
export default {
	name: 'IndexNavMenu',
	components: {
      TheNav,
      IndexBanner,
      IndexMenu
    }
}
</script>
