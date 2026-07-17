<script>
export default {
  name: 'AvaliacoesView',
}
</script>

<template>
  <div class="page">
    <div class="content">
      <h1 class="code">404</h1>
      <h2 class="title">Café não encontrado</h2>

      <p class="text">
        Parece que você tentou acessar uma página que não existe no
        <span class="bold">Campeonato Coffee Quality Challenge</span>.
      </p>

      <div class="box-img">
        <img src="/src/components/icons/coffee-breaks.png" alt="Coffee" class="img">
      </div>

      <div class="btns">
        <a href="/" class="btn btn-brown">Voltar ao Início</a>
        <a href="/ranking" class="btn btn-white">Ver Ranking</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Container principal (fundo escuro e centralização vertical/horizontal) */
.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Inter', sans-serif;
  padding: 20px;
  box-sizing: border-box;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 450px;
  width: 100%;
}

.code {
  font-size: 80px;
  font-weight: 800;
  color: #8C5B35;
  line-height: 1;
  margin-bottom: 8px;
}

.title {
  font-size: 24px;
  font-weight: 700;
  color: #3A3A3A;
  margin-bottom: 20px;
}

.text {
  font-size: 14px;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 24px;
}

.bold {
  font-weight: 600;
  color: #888888;
}

.box-img {
  margin-bottom: 28px;
}

.img {
  width: 70px;
  height: auto;
}

/* Botões */
.btns {
  display: flex;
  gap: 16px;
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border-radius: 8px;
  transition: background-color 0.2s ease, transform 0.1s ease;
  cursor: pointer;
}

.btn-brown {
  background-color: #8C5B35;
  color: #FFFFFF;
}

.btn-brown:hover {
  background-color: #734928;
}

.btn-white {
  background-color: #FFFFFF;
  color: #121212;
}

.btn-white:hover {
  background-color: #E2E2E2;
}

.btn:active {
  transform: scale(0.98);
}

/* Responsividade para telas de celulares pequenos */
@media (max-width: 480px) {
  .btns {
    flex-direction: column;
    width: 100%;
    gap: 12px;
  }

  .btn {
    width: 100%;
    text-align: center;
  }
}
</style>
