<template>
  <div id="aboutMe" class="about-me__wrapper">
    <div class="about-me">
      <div class="section">
        <div class="columns is-multiline">
          <div class="column is-12 column--image column--image--touch is-flex is-justify-content-flex-end is-hidden-desktop">
            <img src="@/assets/images/Danijela_Tadic.png" alt="Danijela Tadic"/>
          </div>
          <div class="column column--title is-12 p-b-0">
            <h1>
              O meni
            </h1>
          </div>
          <div class="column is-12-touch is-8-desktop column--text">
            <p class="p-b-15">
              Ja sam Danijela Tadić, licencirana gestalt psihoterapeutkinja, Imago terapeutkinja u superviziji i magistra pedagogije.
            </p>
            <p class="p-b-15">
              Oduvijek me privlačila ideja kako pomoći drugima i bolje se međusobno razumjeti. Na taj put krenula sam upisujući studij pedagogije. Profesionalnu karijeru započela sam radeći u osnovnoj školi, a potom sam duži period ostala u sustavu obrazovanja. Dodatno sam se educirala u području profesionalnog usmjeravanja i savjetovanja u razvoju karijere te završila program stručnog usavršavanja vezan uz upravljanje ljudskim resursima.
            </p>
            <p class="p-b-15">
              S gestaltom sam se susrela kada sam imala 25 godina. Kroz vlastito terapijsko iskustvo moja terapeutkinja primila me za ruku i povela na jedno nevjerojatno putovanje. Pružajući mi podršku, često me poticala da „bacim” drugačiji pogled na stvari. Gestalt i ja družili smo se tijekom svih ovih godina na različite načine.
            </p>
            <p class="p-b-15">
              Tijekom trogodišnjeg osobnog iskustva partnerske terapije prema principima Imago terapije partnerskih odnosa javila mi se želja za potpunijim upoznavanjem sebe, što me potaknulo na upis edukacije za gestalt psihoterapeuta pri Centru IGW Zagreb.
            </p>
            <p class="p-b-15">
              S vremenom sam odlučila svoj profesionalni put u potpunosti usmjeriti prema psihoterapiji te sam otvorila vlastitu privatnu praksu.
            </p>
            <p class="p-b-15">
              Posebno me zanimaju partnerski odnosi, zbog čega sam nastavila svoje stručno usavršavanje kroz edukaciju iz partnerske terapije prema principima Imago terapije, koju trenutačno završavam uz superviziju.
            </p>
            <p class="p-b-15">
              Kontinuirano se dodatno educiram i usavršavam te sam uključena u superviziju psihoterapijskog rada s ciljem što kvalitetnijeg rada s klijentima.
            </p>
            <p class="p-b-15">
              Članica sam Hrvatske komore psihoterapeuta (HKPT) i Društva gestalt i integrativnih psihoterapeuta Hrvatske (DGIPH).
            </p>
            <p class="p-b-15">
              Radeći ovaj posao ostvarila sam svoj davni san o tome što želim biti i što želim raditi. Privatno sam supruga i majka jednog dječaka i jedne djevojčice. Životni prostor dijelimo s jednom macom.
            </p>
          </div>
          <div class="column is-4 column--image--desktop is-hidden-touch">
            <img src="@/assets/images/Danijela_Tadic.png" alt="Danijela Tadic"/>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Component } from 'vue-property-decorator';

@Component
class AboutMe extends Vue {
}

export default AboutMe;
</script>

<style lang="scss">
.about-me__wrapper {
  padding-top: 160px;

  .about-me {
    background: #222F4F;
    color: #fff;

    h1, p {
      color: #fff;
    }

    .column--title {
      @media screen and (max-width: 1024px)  {
        margin-top: -100px;
      }

      @media screen and (max-width: 768px)  {
        margin-top: -60px;
      }
    }

    .column--image--desktop {
      img {
        margin-top: -280px;
      }
    }

    .column--image--touch {
      img {
        width: 280px;
        margin-top: -180px;

        @media screen and (max-width: 740px)  {
          margin-top: -160px;
          width: 200px;
        }

        @media screen and (max-width: 420px)  {
          margin-top: -140px;
          width: 160px;
        }
      }
    }
  }
}

</style>
