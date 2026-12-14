<template>
  <div class="section features" id="about">
    <div class="columns is-multiline">
      <div v-for="f in features" :key="`feature-${f.name}`" class="column is-3">
        <div class="feature">
          <img :src="f.icon" :alt="f.name">
          <h2>{{ f.name }}</h2>
        </div>
      </div>
    </div>
    <div class="features__intro has-text-centered">
      <p>Ponekad nam je potreban samo drugi pogled kako bismo poznate situacije, vlastite osjećaje i odnose sagledali iz nove perspektive.</p>
      <p>Kroz psihoterapijski odnos i zajedničko istraživanje otvara se prostor za nove uvide, bolje razumijevanje sebe i mogućnost promjene.</p>
      <p>Pozivam vas da zajedno istražimo ono što vas zaokuplja, što vam predstavlja izazov ili što biste željeli promijeniti.</p>
      <p>Veselim se našem susretu.</p>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Component } from 'vue-property-decorator';

@Component
class Features extends Vue {
  get features() {
    return [
      {
        name: 'INDIVIDUALNA PSIHOTERAPIJA',
        icon: require('@/assets/images/features/individulano_savjetovanje.png'),
      },
      {
        name: 'PARTNERSKA PSIHOTERAPIJA',
        icon: require('@/assets/images/features/partnersko_savjetovanje.png'),
      },
      {
        name: 'SAVJETOVANJE ZA MLADE',
        icon: require('@/assets/images/features/savjetovanje_za_mlade.png'),
      },
    ];
  }
}

export default Features;
</script>

<style lang="scss">
.features.section {
  padding-top: 60px;
  padding-bottom: 40px;

    .columns {
      justify-content: center;
      //
      //.column {
      //  width: unset;
      //}
    }

  .feature {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    img {
      height: 80px;
      width: auto;

      @media (min-resolution: 240dpi) {
        height: 60px;
      }

      @media screen and (max-width: 768px) {
        height: 40px;
      }
    }

    h2 {
      font-size: 24px;
      text-transform: uppercase;
      text-align: center;
      line-height: 28px;
      padding-top: 20px;

      @media (min-resolution: 208dpi) {
        font-size: 22px;
      }

      @media screen and (max-width: 1024px) {
        font-size: 20px;
      }
    }
  }

  .features__intro {
    max-width: 1280px;
    margin: 40px auto 0;

    p {
      font-size: 18px;
      text-align: center;

      @media (min-resolution: 208dpi) { font-size: 18px; }
      @media screen and (max-width: 768px) { font-size: 18px; }
    }
  }
}
</style>
