<template>
  <div id="app">
    <router-view/>
    <cookie-banner/>
  </div>
</template>

<script>
import CookieBanner from '@/components/base/CookieBanner.vue';
import { initializeGoogleAds } from '@/services/googleAds';

export default {
  name: 'App',
  components: { CookieBanner },
  created() {
    initializeGoogleAds();
  }
}
</script>

<style>

</style>
