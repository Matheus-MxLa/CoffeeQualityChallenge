<script>
export default {
  name: 'AvaliacoesView',
}
</script>

<template>
  <div class="paginaErro">
    <div class="conteudoErro">
      <h1 class="codigoStatus">404</h1>
      <h2 class="tituloPrincipal">Café não encontrado</h2>

      <p class="textoDescritivo">
        Parece que você tentou acessar uma página que não existe no
        <span class="textoDestacado">Campeonato Coffee Quality Challenge</span>.
      </p>

      <div class="containerImagem">
        <img src="/src/components/icons/coffee-breaks.png" alt="Coffee" class="imagemCafe">
      </div>

      <div class="grupoBotoes">
        <RouterLink to="/" class="botaoAcao botaoMarrom">Voltar ao Início</RouterLink>
        <RouterLink to="/ranking" class="botaoAcao botaoCinzaClaro">Ver Ranking</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>

.paginaErro {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Inter', sans-serif;
  padding: 20px;
  box-sizing: border-box;
}

.conteudoErro {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 450px;
  width: 100%;
}

.codigoStatus {
  font-size: 80px;
  font-weight: 800;
  color: #8C5B35;
  line-height: 1;
  margin-bottom: 8px;
}

.tituloPrincipal {
  font-size: 24px;
  font-weight: 700;
  color: #3A3A3A;
  margin-bottom: 20px;
}

.textoDescritivo {
  font-size: 14px;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 24px;
}

.textoDestacado {
  font-weight: 600;
  color: #888888;
}

.containerImagem {
  margin-bottom: 28px;
}

.imagemCafe {
  width: 70px;
  height: auto;
}

.grupoBotoes {
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.botaoAcao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  border-radius: 10px;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  border: none;
  min-width: 150px;
}

.botaoMarrom {
  background-color: #8C5B35;
  color: #FFFFFF;
}

.botaoMarrom:hover {
  background-color: #734928;
  box-shadow: 0 4px 12px rgba(140, 91, 53, 0.2);
}

.botaoCinzaClaro {
  background-color: #F1F3F5;
  color: #212529;
}

.botaoCinzaClaro:hover {
  background-color: #E2E6EA;
}

.botaoAcao:active {
  transform: scale(0.97);
}

@media (max-width: 480px) {
  .grupoBotoes {
    flex-direction: column;
    width: 100%;
    gap: 12px;
  }

  .botaoAcao {
    width: 100%;
  }
}
</style>
