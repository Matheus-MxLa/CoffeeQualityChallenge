<script>
// Importamos a lista reativa 'avaliacoes' em vez de 'avaliacoesBase'
import { avaliacoes } from '@/data/avaliacoes.js'

export default {
  name: 'HomeView',
  data() {
    return {
      avaliacoes: avaliacoes,
    }
  },
  computed: {
    totalAvaliados() {
      return this.avaliacoes.length
    },

    cafeMaiorNota() {
      if (this.avaliacoes.length === 0) return null

      let maior = this.avaliacoes[0]
      for (let i = 1; i < this.avaliacoes.length; i++) {
        if (this.avaliacoes[i].mediaSCA > maior.mediaSCA) {
          maior = this.avaliacoes[i]
        }
      }
      return maior
    },
    ultimaAvaliacao() {
      if (this.avaliacoes.length === 0) return null
      return this.avaliacoes[0]
    },
  },
}
</script>

<template>
  <div class="home">
    <h1>Home - Coffee Quality Challenge</h1>

    <div class="cards">
      <div class="card">
        <h3>Total de Cafés Avaliados</h3>
        <p class="destaque">{{ totalAvaliados }}</p>
        <p>cafés</p>
      </div>

      <div class="card" v-if="cafeMaiorNota">
        <h3>Café com Maior Nota</h3>
        <p class="destaque">{{ cafeMaiorNota.mediaSCA }}</p>
        <p>
          <strong>{{ cafeMaiorNota.nomeCafe }}</strong>
        </p>
        <p>{{ cafeMaiorNota.produtor }}</p>
      </div>

      <div class="card" v-if="ultimaAvaliacao">
        <h3>Última Avaliação</h3>
        <p class="destaque">{{ ultimaAvaliacao.mediaSCA }}</p>
        <p>
          <strong>{{ ultimaAvaliacao.nomeCafe }}</strong>
        </p>
        <p>{{ ultimaAvaliacao.produtor }}</p>
      </div>
    </div>

    <div class="botao">
      <RouterLink to="/avaliacoes" class="avaliacoes">Avaliações</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 20px;
  text-align: center;
}

.cards {
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 20px;
  margin: 30px auto;
  max-width: 1000px;
}

.card {
  flex: 1;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

.destaque {
  font-size: 2em;
  font-weight: bold;
  color: #6f4e37;
  margin: 10px 0;
}

.botao {
  margin-top: 25px;
}

.avaliacoes {
  display: inline-block;
  background-color: #5c3a21;
  color: #ffffff;
  border: none;
  padding: 12px 28px;
  font-size: 1rem;
  border-radius: 6px;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.2s;
}

.avaliacoes:hover {
  background-color: #432815;
}
</style>
