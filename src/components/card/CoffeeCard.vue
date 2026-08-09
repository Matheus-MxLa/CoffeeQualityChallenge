<script setup>
defineProps([
  'id',
  'nomeCafe',
  'produtor',
  'aroma',
  'sabor',
  'acidez',
  'corpo',
  'finalizacao',
  'mediaSCA',
  'observacoes',
])
</script>

<template>
  <div class="coffee-card">
    <h2>{{ nomeCafe }}</h2>
    <p>{{ produtor }}</p>
    <p>Aroma: {{ aroma }}</p>
    <p>Sabor: {{ sabor }}</p>
    <p>Acidez: {{ acidez }}</p>
    <p>Corpo: {{ corpo }}</p>
    <p>Finalização: {{ finalizacao }}</p>
    <p>Média SCA: {{ mediaSCA }}</p>
    <p>{{ observacoes }}</p>
  </div>
</template>

<style scoped>
.coffee-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  background-color: #f9f9f9;
}
</style>
