<script setup>
import { ref, computed } from 'vue'
import { avaliacoes } from '@/data/avaliacoes.js'

const cafeSelecionado = ref(null)

const rankingOrdenado = computed(() => {
  return [...avaliacoes].sort((a, b) => b.mediaSCA - a.mediaSCA)
})

function verDetalhes(cafe) {
  cafeSelecionado.value = cafe
}

function voltar() {
  cafeSelecionado.value = null
}
</script>

<template>
  <div class="containerRanking">
    <div v-if="!cafeSelecionado">
      <div class="cabecalhoRanking">
        <div>
          <h2>Ranking Geral</h2>
          <p>Classificação dos melhores cafés do campeonato.</p>
        </div>
        <div class="cardTotal">
          <span>Total de Cafés Avaliados</span>
          <h1>{{ avaliacoes.length }}</h1>
        </div>
      </div>

      <div class="listaRanking">
        <div class="linhaCabecalho">
          <div>Posição</div>
          <div>Café</div>
          <div>Produtor</div>
          <div>Nota Final (Média SCA)</div>
          <div>Ações</div>
        </div>

        <div v-for="(cafe, index) in rankingOrdenado" :key="cafe.id" class="linhaItem">
          <div class="posicao">#{{ index + 1 }}</div>
          <div>{{ cafe.nomeCafe }}</div>
          <div>{{ cafe.produtor }}</div>
          <div class="nota">{{ cafe.mediaSCA }}</div>
          <div>
            <button class="botaoDetalhes" @click="verDetalhes(cafe)">Ver Detalhes</button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="containerDetalhes">
      <button class="botaoVoltar" @click="voltar">Voltar para Ranking</button>

      <div class="cardPrincipal">
        <div>
          <h2>{{ cafeSelecionado.nomeCafe }}</h2>
          <p>Produtor: {{ cafeSelecionado.produtor }}</p>
        </div>
        <div class="caixaNota">
          <span>Nota Final (Média SCA)</span>
          <h1 class="nota">{{ cafeSelecionado.mediaSCA }}</h1>
        </div>
      </div>

      <h3>Notas por Critério</h3>
      <div class="gridCriterios">
        <div class="itemCriterio">
          <span>Aroma</span>
          <p class="valorCriterio">{{ cafeSelecionado.aroma }}</p>
        </div>
        <div class="itemCriterio">
          <span>Sabor</span>
          <p class="valorCriterio">{{ cafeSelecionado.sabor }}</p>
        </div>
        <div class="itemCriterio">
          <span>Acidez</span>
          <p class="valorCriterio">{{ cafeSelecionado.acidez }}</p>
        </div>
        <div class="itemCriterio">
          <span>Corpo</span>
          <p class="valorCriterio">{{ cafeSelecionado.corpo }}</p>
        </div>
        <div class="itemCriterio">
          <span>Finalização</span>
          <p class="valorCriterio">{{ cafeSelecionado.finalizacao }}</p>
        </div>
      </div>

      <h3>Observações</h3>
      <div class="caixaObservacoes">
        <p>{{ cafeSelecionado.observacoes || 'Sem observações.' }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.containerRanking {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.cabecalhoRanking {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.cardTotal {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  padding: 10px 20px;
  border-radius: 8px;
  text-align: center;
}

.cardTotal h1 {
  margin: 0;
  color: #4a2c11;
}

.listaRanking {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.linhaCabecalho {
  display: flex;
  background-color: #f5f5f5;
  padding: 12px;
  font-weight: bold;
  border-bottom: 1px solid #ddd;
}

.linhaItem {
  display: flex;
  padding: 12px;
  border-bottom: 1px solid #eee;
  align-items: center;
}

.linhaCabecalho > div,
.linhaItem > div {
  flex: 1;
}

.posicao {
  color: #888;
}

.nota {
  font-size: 1.2rem;
  color: #2e7d32;
}

.botaoDetalhes {
  background-color: #ffffff;
  border: 1px solid #ccc;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.botaoDetalhes:hover {
  background-color: #f0f0f0;
}

.botaoVoltar {
  background: none;
  border: 1px solid #ccc;
  padding: 8px 14px;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
}

.cardPrincipal {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.caixaNota {
  background-color: #fffaf0;
  border: 1px solid #f3e5d8;
  padding: 10px 20px;
  border-radius: 8px;
  text-align: center;
}

.caixaNota h1 {
  margin: 0;
}

.gridCriterios {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.itemCriterio {
  flex: 1;
  background: #fff;
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 6px;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.valorCriterio {
  font-size: 1.2rem;
  margin: 5px 0 0 0;
}

.caixaObservacoes {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 6px;
}
</style>
