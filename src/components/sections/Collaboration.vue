<template>
  <div id="collaboration" class="collaboration">
      <div class="section has-text-centered">
        <h1 class="has-text-centered">
          Profesionalno iskustvo i suradnja
        </h1>
        <p>
          Tijekom edukacije iz gestalt psihoterapije volontirala sam u <a href="https://www.centarbea.hr" target="_blank">Centru za poremećaje hranjenja BEA</a>, pružajući savjetodavnu podršku korisnicima uz stručnu superviziju, a nakon završetka edukacije ostala sam u profesionalnom kontaktu s Centrom.
        </p>
        <p>
          Također sam surađivala s <a href="https://centarvrijednost.com.hr" target="_blank">Centrom za razvoj vrijednosti</a> u okviru aktivnosti usmjerenih na pružanje dostupne psihosocijalne podrške i savjetovanja.
        </p>
      </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { Component } from 'vue-property-decorator';

@Component
class Quote extends Vue {
}

export default Quote;
</script>

<style lang="scss">
.collaboration {
  background: #03AFAE;
  color: #fff;

  h1, p, a {
    color: #fff;
  }

  h1 {
    padding-bottom: 12px;
  }

  p + p {
    margin-top: 1em;
  }

  a:hover {
    color: #222F4F;
  }
}

</style>
