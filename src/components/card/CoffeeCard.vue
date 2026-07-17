<script setup>
defineProps(['id', 'nomeCafe', 'produtor', 'aroma', 'sabor', 'acidez', 'corpo', 'finalizacao', 'mediaSCA', 'observacoes']);
</script>

<template>
  <section class="avaliacoes">
    <div>
      <h2>{{ nomeCafe }}</h2>
      <p>{{ produtor }}</p>
      <p>Média SCA: {{ mediaSCA }}</p>
    </div>
  </section>
</template>

<style scoped>

</style>
