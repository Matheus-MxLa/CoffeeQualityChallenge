<script setup>
import { ref } from 'vue'
import CoffeeCard from './CoffeeCard.vue'
import { avaliacoes, adicionarAvaliacao } from '@/data/avaliacoes.js'

const nomeCafe = ref('')
const produtor = ref('')
const aroma = ref(0)
const sabor = ref(0)
const acidez = ref(0)
const corpo = ref(0)
const finalizacao = ref(0)
const observacoes = ref('')
const mediaSCA = ref(0)

function calcularMedia() {
  const soma =
    Number(aroma.value) +
    Number(sabor.value) +
    Number(acidez.value) +
    Number(corpo.value) +
    Number(finalizacao.value)
  mediaSCA.value = (soma / 5).toFixed(1)
}

function salvar() {
  const novo = {
    id: Date.now(),
    nomeCafe: nomeCafe.value,
    produtor: produtor.value,
    aroma: Number(aroma.value),
    sabor: Number(sabor.value),
    acidez: Number(acidez.value),
    corpo: Number(corpo.value),
    finalizacao: Number(finalizacao.value),
    mediaSCA: Number(mediaSCA.value),
    observacoes: observacoes.value,
  }
  adicionarAvaliacao(novo)
  limpar()
}

function limpar() {
  nomeCafe.value = ''
  produtor.value = ''
  aroma.value = 0
  sabor.value = 0
  acidez.value = 0
  corpo.value = 0
  finalizacao.value = 0
  observacoes.value = ''
  mediaSCA.value = 0
}
</script>

<template>
  <div class="container">
    <div class="coluna-lista">
      <h2>Cafés Avaliados ({{ avaliacoes.length }})</h2>
      <CoffeeCard
        v-for="coffee in avaliacoes"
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

    <div class="coluna-form">
      <h2>Nova Avaliação</h2>

      <div class="campo">
        <label>Nome do Café:</label>
        <input type="text" v-model="nomeCafe" placeholder="Ex: Bourbon Amarelo" />
      </div>

      <div class="campo">
        <label>Produtor:</label>
        <input type="text" v-model="produtor" placeholder="Ex: Fazenda Boa Vista" />
      </div>

      <div class="notas-linha">
        <div>
          <label>Aroma</label>
          <input type="number" v-model="aroma" @input="calcularMedia" />
        </div>
        <div>
          <label>Sabor</label>
          <input type="number" v-model="sabor" @input="calcularMedia" />
        </div>
        <div>
          <label>Acidez</label>
          <input type="number" v-model="acidez" @input="calcularMedia" />
        </div>
        <div>
          <label>Corpo</label>
          <input type="number" v-model="corpo" @input="calcularMedia" />
        </div>
        <div>
          <label>Finalização</label>
          <input type="number" v-model="finalizacao" @input="calcularMedia" />
        </div>
      </div>

      <div class="campo">
        <label>Observações:</label>
        <textarea v-model="observacoes"></textarea>
      </div>

      <div class="caixa-media">
        <p>Média SCA:</p>
        <h1>{{ mediaSCA }}</h1>
      </div>

      <div class="botoes">
        <button type="button" @click="limpar">Limpar</button>
        <button type="button" @click="salvar">Salvar Avaliação</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  gap: 20px;
  padding: 20px;
}

.coluna-lista {
  flex: 1;
}

.coluna-form {
  flex: 1;
  background-color: #fff;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
}

.campo {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
}

.notas-linha {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.notas-linha div {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.caixa-media {
  background-color: #fcf8f2;
  text-align: center;
  padding: 10px;
  border-radius: 5px;
  margin-bottom: 10px;
}

.botoes {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
