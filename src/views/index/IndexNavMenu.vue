<template>
  <div class="shopNav">
    <div class="slideall">
      <TheNav/>
      <IndexMenu/>
    </div>
  </div>
</template>

<script>
import TheNav from '@/components/TheNav';
import IndexMenu from '@/views/index/IndexMenu';
export default {
	name: 'IndexNavMenu',
	components: {
      TheNav,
      IndexMenu
    }
}
</script>
