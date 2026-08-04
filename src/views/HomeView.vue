<script>
export default {
  name: 'HomeView',
}
</script>

<template>
  <div class="containerPrincipal">
    <section class="cartaoDestaque">
      <div class="imagemDestaque">
        <img src="/src/components/icons/coffee-cup.png" alt="Ilustração Café" />
      </div>
      <div class="conteudoDestaque">
        <h1 class="tituloDestaque">Campeonato de Avaliação de Qualidade de Café</h1>
        <div class="divisorDestaque"></div>
        <p class="subtituloDestaque">Avalie, compare e descubra os melhores cafés especiais.</p>
      </div>
    </section>

    <div class="gradeEstatisticas">
      <div class="cartaoEstatistica">
        <div class="envoltorioIcone iconeLaranja">
          <img src="/src/components/icons/image.png" alt="person" class="iconeEstatistica"/>
        </div>
        <div class="informacaoCartao">
          <span class="rotuloCartao">Total de Cafés Avaliados</span>
          <strong class="valorCartao">12</strong>
          <span class="subtextoCartao">cafés</span>
        </div>
      </div>

      <div class="cartaoEstatistica">
        <div class="envoltorioIcone iconeVerde">
          <img src="/src/components/icons/trofeu.png" alt="person" class="iconeEstatisticaDois"/>
        </div>
        <div class="informacaoCartao">
          <span class="rotuloCartao">Café com Maior Nota</span>
          <strong class="valorCartao">9.3</strong>
          <span class="subtextoCartao">Bourbon Amarelo</span>
        </div>
      </div>

      <div class="cartaoEstatistica">
        <div class="envoltorioIcone iconeAzul">
          <img src="/src/components/icons/relogio.png" alt="person" class="iconeEstatisticaDois"/>
        </div>
        <div class="informacaoCartao">
          <span class="rotuloCartao">Última Avaliação</span>
          <strong class="valorCartao">8.7</strong>
          <span class="subtextoCartao">Arara</span>
        </div>
      </div>
    </div>

    <div class="areaAcao">
      <nav>
        <ul>
          <li class="none"><RouterLink to="/avaliacoes" class="botaoPrincipal">Ver Avaliações</RouterLink></li>
        </ul>
      </nav>
    </div>

    <section class="bannerInformativo">
      <div class="conteudoBanner">
        <div class="textoBanner">
          <i class="iconeBanner"></i>
          <div>
            <h3 class="tituloBanner">Participe e faça a diferença!</h3>
            <p class="descricaoBanner">
              Cada avaliação ajuda a reconhecer o trabalho dos produtores e a valorizar o café de qualidade.
            </p>
          </div>
        </div>
      </div>
    </section>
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
  display: flex;
  align-items: center;
  gap: 15px;
}

.envoltorioIcone {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.iconeEstatistica {
  width: 60px;
  height: 60px;
  object-fit: contain;
}

.iconeEstatisticaDois {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.iconeLaranja { background-color: #fff4e6; }
.iconeVerde { background-color: #f1f5f0; }
.iconeAzul { background-color: #ebf2f7; }

.informacaoCartao {
  display: flex;
  flex-direction: column;
}

.rotuloCartao {
  font-size: 13px;
  font-weight: 600;
  color: #666;
}

.valorCartao {
  font-size: 28px;
  color: #1a1a1a;
  margin: 2px 0;
}

.subtextoCartao {
  font-size: 13px;
  color: #888;
}

/* Área do Botão */
.areaAcao {
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
}
.none {
    list-style: none;
}
.botaoPrincipal {
  background-color: #5d3a1a;
  color: white;
  border: none;
  padding: 14px 32px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: background 0.3s;
}

.botaoPrincipal:hover {
  background-color: #4a2e15;
}

/* Banner de Informação */
.bannerInformativo {
  background-color: #f9f5f0;
  border-radius: 16px;
  padding: 30px;
  overflow: hidden;
  position: relative;
}

.conteudoBanner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.textoBanner {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  z-index: 2;
}

.tituloBanner {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 8px;
}

.descricaoBanner {
  color: #555;
  max-width: 400px;
}

.ilustracaoBanner {
  position: absolute;
  right: 0;
  bottom: -10px;
  opacity: 0.8;
}

.ilustracaoBanner img {
  width: 400px;
}

/* Responsividade Básica */
@media (max-width: 900px) {
  .cartaoDestaque { flex-direction: column; text-align: center; }
  .gradeEstatisticas { grid-template-columns: 1fr; }
  .ilustracaoBanner { display: none; }
}
</style>
