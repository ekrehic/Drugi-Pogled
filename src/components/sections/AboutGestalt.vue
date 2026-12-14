<template>
    <div id="aboutGestalt" class="about-gestalt">
      <div class="section">
        <div class="columns is-multiline">
          <div class="column is-4 column--image lh-0">
            <img src="@/assets/images/Gestalt_therapy.png" alt="Gestalt therapy" class="is-hidden-mobile"/>
            <img src="@/assets/images/Gestalt_therapy_mobile.png" alt="Gestalt therapy" class="is-hidden-tablet"/>
          </div>
          <div class="column is-8 column--text is-flex is-flex-direction-column is-justify-content-flex-end">
            <h1>
              O gestalt psihoterapiji
            </h1>
            <p class="p-b-15">
              Gestalt psihoterapija humanistički je i iskustveno usmjeren psihoterapijski pravac koji čovjeka promatra kao cjelovito biće, uzimajući u obzir njegove misli, osjećaje, tjelesne doživljaje i odnose s drugima.
            </p>
            <p class="p-b-15">
              U središtu gestalt psihoterapije nalazi se svjesnost o vlastitom iskustvu, odnosno prepoznavanje onoga što osjećamo, mislimo i doživljavamo u sadašnjem trenutku. Iako naša prošla iskustva oblikuju način na koji živimo i uspostavljamo odnose, upravo kroz razumijevanje onoga što se događa „ovdje i sada” otvara se mogućnost novih uvida i promjene.
            </p>
            <p class="p-b-15">
              Gestalt psihoterapija posebno naglašava važnost odnosa između terapeuta i klijenta. Kroz odnos povjerenja, prihvaćanja i autentičnog susreta stvara se siguran prostor u kojem osoba može istraživati vlastita iskustva, emocije, potrebe i obrasce ponašanja.
            </p>
            <p class="p-b-15">
              U terapijskom procesu koriste se razgovor, istraživanje doživljaja te različiti iskustveni eksperimenti koji mogu pomoći osobi da bolje razumije sebe i način na koji uspostavlja kontakt s drugima. Naglasak nije na davanju gotovih rješenja, nego na zajedničkom istraživanju i otkrivanju novih mogućnosti.
            </p>
            <p class="p-b-15">
              Jedno od važnih načela gestalt psihoterapije jest razvijanje osobne svjesnosti i odgovornosti za vlastite izbore, uz uvažavanje životnih okolnosti i iskustava koja su nas oblikovala. Bolje razumijevanje vlastitih potreba, osjećaja i načina reagiranja može pridonijeti većem samoprihvaćanju, kvalitetnijim odnosima i osjećaju osobne slobode.
            </p>
            <p class="p-b-15">
              Gestalt psihoterapija ne nastoji promijeniti osobu u ono što bi trebala biti, nego joj pružiti podršku da bolje upozna, razumije i prihvati sebe. Upravo takvo razumijevanje i prihvaćanje sebe može postati polazište za osobni rast i promjenu.
            </p>
          </div>
        </div>
      </div>

    </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Component } from 'vue-property-decorator';

@Component
class AboutGestalt extends Vue {
}

export default AboutGestalt;
</script>

<style lang="scss">
.about-gestalt {
  padding-top: 20px;

  h1 {
    padding-bottom: 12px;
  }

  .column--image {
    padding-right: 40px;

    @media screen and (max-width: 768px) {
      padding-right: 12px;
    }
  }

  .column--text {
    padding-left: 40px;

    @media screen and (max-width: 768px) {
      padding-left: 12px;
    }
  }
}
</style>
