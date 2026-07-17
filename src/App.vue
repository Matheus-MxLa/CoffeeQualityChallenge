<script setup>
import CoffeeFooter from './components/layout/CoffeeFooter.vue'
import CoffeeHeader from './components/layout/CoffeeHeader.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <CoffeeHeader />
  <main>
    <RouterView />
  </main>
  <CoffeeFooter />
</template>

<style scoped>

</style>
