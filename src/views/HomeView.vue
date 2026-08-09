<script>
export default {
  name: 'HomeView',
}
</script>

<template class="home-view">
  <div class="home">
    <h1>Home - Coffee Quality Challenge</h1>
  </div>
</template>

<style scoped>
/* Container Principal */
.containerPrincipal {
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Inter', sans-serif;
  color: #333;
}

/* Cartão Destaque */
.cartaoDestaque {
  background-color: #f9f5f0;
  border-radius: 16px;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  margin-bottom: 30px;
}

.imagemDestaque img {
  width: 280px;
  height: auto;
}

.conteudoDestaque {
  max-width: 500px;
  text-align: center;
}

.tituloDestaque {
  font-size: 42px;
  color: #1a1a1a;
  font-weight: 700;
  margin-bottom: 15px;
}

.divisorDestaque {
  width: 60px;
  height: 3px;
  background-color: #c4a484;
  margin: 20px auto;
}

.subtituloDestaque {
  font-size: 20px;
  color: #555;
}

/* Grade de Estatísticas */
.gradeEstatisticas {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.cartaoEstatistica {
  background: #ce2a1e;
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 20px;
  color: blue;
  background-color: #ecab6ac5;
}
</style>
