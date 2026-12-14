<template>
  <section v-if="consent.bannerOpen" class="cookie-banner" aria-labelledby="cookie-banner-title" aria-describedby="cookie-banner-description">
    <div class="cookie-banner__content">
      <div>
        <h2 id="cookie-banner-title" ref="title" tabindex="-1">Ova web-stranica koristi kolačiće</h2>
        <p id="cookie-banner-description">Koristimo nužne tehnologije za funkcioniranje web-stranice. Prihvaćanjem opcionalnih kolačića dopuštate Googleu obradu tehničkih podataka i podataka za mjerenje oglašavanja radi mjerenja učinkovitosti Google Ads oglašavanja. Svoj odabir možete promijeniti u bilo kojem trenutku putem postavki kolačića u podnožju stranice.</p>
        <a class="cookie-banner__privacy" href="https://business.safety.google/privacy/" target="_blank" rel="noopener noreferrer">Kako Google obrađuje osobne podatke</a>
      </div>
      <div class="cookie-banner__actions">
        <button type="button" @click="choose('rejected')">Odbij opcionalne</button>
        <button type="button" @click="choose('accepted')">Prihvati sve</button>
      </div>
    </div>
  </section>
</template>

<script>
import { cookieConsent } from '@/services/cookieConsent';

export default {
  data() {
    return { consent: cookieConsent.state, previousFocus: null };
  },
  watch: {
    'consent.bannerOpen'(open) {
      if (open) {
        this.previousFocus = document.activeElement;
        this.$nextTick(() => this.$refs.title && this.$refs.title.focus());
      } else if (this.previousFocus) {
        this.previousFocus.focus();
        this.previousFocus = null;
      }
    },
  },
  methods: {
    choose(choice) {
      cookieConsent.choose(choice);
    },
  },
};
</script>

<style lang="scss" scoped>
.cookie-banner {
  position: fixed;
  z-index: 200;
  bottom: 0;
  left: 0;
  width: 100%;
  max-height: 100vh;
  overflow-y: auto;
  padding: 20px 24px;
  background: #f8f5f1;
  box-shadow: 0 -3px 18px rgba(34, 47, 79, .2);

  &__content {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 24px;
  }

  h2 { font-size: 24px; margin: 0 0 6px; }
  p { margin: 0; text-align: left; }
  &__privacy { display: inline-block; margin-top: 8px; text-decoration: underline; }
  &__actions { display: flex; flex-shrink: 0; gap: 12px; }
  button {
    border: 2px solid #083c5a;
    border-radius: 4px;
    padding: 10px 16px;
    background: #083c5a;
    color: #fff;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  button:hover { background: #07526f; }
  button:focus-visible, h2:focus-visible { outline: 3px solid #03afae; outline-offset: 3px; }
  @media screen and (max-width: 900px) {
    &__content { flex-direction: column; align-items: stretch; gap: 14px; }
    &__actions { flex-wrap: wrap; }
    button { flex: 1 1 180px; }
  }
}
</style>
