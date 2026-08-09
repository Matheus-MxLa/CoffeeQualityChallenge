<script setup>
import CoffeeCard from './CoffeeCard.vue'
import avaliacoesBase from '@/data/avaliacoes.js'
</script>

<template>
  <div class="coffee-list">
    <CoffeeCard
     v-for="coffee in avaliacoesBase"
    :key="coffee.id"
    :id="coffee.id"
    :nomeCafe="coffee.nomeCafe"
    :produtor="coffee.produtor"
    :aroma="coffee.aroma"
    :sabor="coffee.sabor"
    :acidez="coffee.acidez"
    :corpo="coffee.corpo"
    :finalizacao="coffee.finalizacao"
    :mediaSCA="coffee.mediaSCA"
    :observacoes="coffee.observacoes"
    />
  </div>
</template>

<style scoped>

</style>
