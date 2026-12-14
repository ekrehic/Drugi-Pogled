<template>
  <div class="section services" id="services">
    <h1 class="has-text-centered">
      Usluge i cjenik
    </h1>

    <div class="columns is-multiline is-justify-content-center p-t-20 p-b-20 service-list">
      <div v-for="s in services" :key="s.name" class="service">
        <div class="title"><h2>{{ s.name }}</h2></div>
        <div class="description">
          <p v-for="paragraph in s.description" :key="paragraph">{{ paragraph }}</p>
        </div>
        <div class="service__details">
          <div class="separator"></div>
          <p class="duration">{{ s.duration }}</p>
          <p class="price">{{ s.price }}</p>
        </div>
      </div>
    </div>
    <h2 class="meeting-title">Način održavanja susreta</h2>
    <p>Susrete je moguće dogovoriti uživo ili online, putem platformi Google Meet, Zoom i WhatsApp videopoziva.</p>
    <p>Radno vrijeme prema dogovoru.</p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Component } from 'vue-property-decorator';

@Component
class Services extends Vue {
  get services() {
    return [
      {
        name: 'Individualna psihoterapija',
        description: [
          'Individualna psihoterapija namijenjena je odraslim osobama koje se suočavaju s emocionalnim poteškoćama, anksioznošću, stresom, izazovima u međuljudskim odnosima ili različitim životnim promjenama.',
          'Psihoterapijski rad može pomoći u prepoznavanju i razumijevanju vlastitih osjećaja, potreba i obrazaca ponašanja te razvijanju novih načina suočavanja sa životnim izazovima.',
        ],
        duration: '60 minuta',
        price: '50 €',
      },
      {
        name: 'Partnerska psihoterapija',
        description: [
          'Partnerska psihoterapija namijenjena je parovima koji se suočavaju s teškoćama u komunikaciji, ponavljajućim sukobima, osjećajem udaljenosti ili drugim izazovima u partnerskom odnosu.',
          'U radu s parovima, uz gestalt pristup, primjenjujem i elemente Imago terapije partnerskih odnosa, s naglaskom na međusobno razumijevanje, prepoznavanje potreba obaju partnera i razvijanje kvalitetnije komunikacije.',
        ],
        duration: '90 minuta',
        price: '70 €',
      },
      {
        name: 'Savjetovanje za mlade',
        description: [
          'Savjetovanje za mlade namijenjeno je adolescentima i mladima kojima je potrebna pedagoška i razvojna podrška u suočavanju s izazovima odrastanja, obrazovanja i svakodnevnog života.',
          'Savjetovanje može obuhvaćati teme poput školskih i studijskih poteškoća, motivacije za učenje, organizacije vremena, odnosa s vršnjacima, komunikacije, donošenja odluka i osobnog razvoja.',
          'Rad je usmjeren na prepoznavanje vlastitih sposobnosti, razvijanje samopouzdanja i vještina potrebnih za uspješnije suočavanje sa svakodnevnim izazovima.',
        ],
        duration: '60 minuta',
        price: '50 €',
      },
    ];
  }
}

export default Services;
</script>

<style lang="scss">
.services.section {
  background: #DED0BF;
  text-align: center;

  h1 {
    padding-bottom: 12px;
  }

  > * {
    text-align: center;
  }

  .service-list {
    gap: 30px;
    align-items: stretch;
  }

  .meeting-title {
    font-size: 24px;
    margin-bottom: 12px;
  }

  .service {
    display: flex;
    flex-direction: column;
    flex: 1 1 260px;
    max-width: 440px;
    background: #F8F5F1;
    padding: 20px;

    @media screen and (max-width: 768px) {
      margin: 0 auto 20px;
    }

    > * {
      text-align: center;
    }

    .title {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      min-height: 72px;
      margin-bottom: 10px;

      h2 {
        font-size: 20px;
        text-transform: uppercase;
        text-align: center;
        line-height: 24px;

        @media (min-resolution: 208dpi) {
          font-size: 18px;
        }

        @media screen and (max-width: 1024px) {
          font-size: 18px;
        }
      }
    }

    .description p + p {
      margin-top: 1em;
    }

    .service__details {
      margin-top: auto;
      padding-top: 20px;
    }

    .price {
      font-size: 34px;
    }

    .duration {
      font-size: 20px;
    }

    .separator {
      height: 2px;
      width: 50%;
      background: #DED0BF;
      margin: 0 auto 10px;
    }
  }

  .info {
    font-size: 12px;
    color: #fff;
  }
}


</style>
