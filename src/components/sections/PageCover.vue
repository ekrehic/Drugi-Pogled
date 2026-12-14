<template>
    <div class="cover">
      <div class="cover__content section">
        <img class="logo" src="@/../public/drugi-pogled-logo.png" alt="DRUGI POGLED"/>
        <p class="logo__subtitle">Psihoterapija i savjetovanje</p>
        <div class="cover__intro">
          <p>Drugi pogled pruža usluge <span class="has-text-weight-semibold">individualne i partnerske psihoterapije</span>, temeljene na načelima <span class="has-text-weight-semibold">gestalt psihoterapije</span>, uz primjenu elemenata <span class="has-text-weight-semibold">Imago terapije</span> u radu s parovima.</p>
          <p>Psihoterapija je prostor u kojem, kroz odnos povjerenja i razumijevanja, možemo istraživati vlastita iskustva, emocije i obrasce odnosa te otvarati mogućnosti za <span class="has-text-weight-semibold">osobni rast, promjenu i kvalitetnije odnose.</span></p>
        </div>
        <button class="button is-large" @click="modals.contact = true">
          Zatražite termin
        </button>
      </div>
      <b-modal v-model="modals.contact">
        <div class="modal__body">
          <contact-form/>
        </div>
      </b-modal>
    </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Component } from 'vue-property-decorator';
import ContactForm from "@/components/forms/ContactForm.vue";

@Component({
  components: {
    ContactForm,
  }
})class PageCover extends Vue {
  modals = {
    contact: false,
  }
}

export default PageCover;
</script>

<style lang="scss">
.cover {
  position: relative;
  min-height: calc(100vh - 72px);
  background-image: url("images/DrugiPogled-cover.png");
  background-position: bottom;

  @media screen and (max-width: 1024px) {
    min-height: calc(100vh - 56px);
  }

  .cover__content {
    display: flex;
    min-height: calc(100vh - 72px);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 5;
    position: relative;
    padding: 40px 40px 80px;

    .logo {
      max-width: 380px;
      margin-bottom: 0;

      @media (min-resolution: 240dpi) {
        max-width: 300px;
      }

      @media (min-resolution: 320dpi) {
        max-width: 240px;
      }

      @media screen and (max-width: 1024px) {
        max-width: 300px;
      }

      @media screen and (max-width: 768px) {
        max-width: 180px;
      }
    }

    .logo__subtitle {
      color: #00aaa9;
      font-family: 'Advent Pro', sans-serif;
      font-size: 20px;
      letter-spacing: 3px;
      text-transform: lowercase;
      text-align: center;
      margin-bottom: 20px;
    }

    .wave {
      max-width: 100px;
      margin-bottom: 40px;

      @media screen and (max-width: 1024px) {
        max-width: 60px;
      }

    }

    .cover__intro {
      margin-bottom: 30px;
      text-align: center;
      max-width: 1200px;

      p {
        font-size: 20px;
        text-align: center;

        & + p { margin-top: 1em; }

        @media (min-resolution: 208dpi) { font-size: 18px; }
        @media screen and (max-width: 768px) { font-size: 18px; }
      }
    }

    .button {
      box-shadow: 0 0 4px #4B778D;
    }
  }
}
</style>
