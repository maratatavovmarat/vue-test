<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-4">📦 Остатки на складах</h1>

    <div class="mb-4 flex gap-4">
      <label>
        Дата с:
        <input type="date" v-model="dateFrom" class="border px-2 py-1 rounded"/>
      </label>
      <label>
        Дата по:
        <input type="date" v-model="dateTo" class="border px-2 py-1 rounded"/>
      </label>
      <button @click="fetchData" class="bg-blue-600 text-white px-4 py-1 rounded">Применить</button>
    </div>

    <div class="mb-6 bg-white p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-semibold mb-4 text-blue-700">График остатков</h2>
      <ChartComponent v-if="stocksData.length" :data="chartData"/>
      <p v-else>Загрузка графика...</p>
    </div>

    <div class="bg-white p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-semibold mb-4 text-blue-700">Таблица данных</h2>
      <table class="w-full table-auto border-collapse border border-gray-200">
        <thead>
          <tr class="bg-blue-100">
            <th class="border px-4 py-2">Склад</th>
            <th class="border px-4 py-2">Остаток</th>
            <th class="border px-4 py-2">Регион</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in stocksData" :key="item.id">
            <td class="border px-4 py-2">{{ item.name }}</td>
            <td class="border px-4 py-2">{{ item.quantity }}</td>
            <td class="border px-4 py-2">{{ item.region }}</td>
          </tr>
        </tbody>
      </table>

      <div class="mt-4 flex gap-2">
        <button @click="prevPage" :disabled="page===1" class="px-3 py-1 bg-gray-300 rounded">Назад</button>
        <span>Страница {{ page }}</span>
        <button @click="nextPage" class="px-3 py-1 bg-gray-300 rounded">Вперед</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import ChartComponent from "../components/ChartComponent.vue";

const API_HOST = "http://109.73.206.144:6969/api";
const API_KEY = "E6kUTYrYwZq2tN4QEtyzsbEBk3ie";

const stocksData = ref([]);
const page = ref(1);
const limit = 100;

const dateFrom = ref("2025-01-01");
const dateTo = ref("2025-12-31");

const fetchData = async () => {
  try {
    const url = `${API_HOST}/stocks?dateFrom=${dateFrom.value}&dateTo=${dateTo.value}&page=${page.value}&limit=${limit}&key=${API_KEY}`;
    const res = await axios.get(url);
    stocksData.value = res.data.data || res.data;
  } catch (e) {
    console.error("Ошибка загрузки stocks:", e);
  }
};

onMounted(() => {
  fetchData();
});

const chartData = computed(() => ({
  labels: stocksData.value.map(i => i.name),
  datasets: [
    {
      label: "Остаток на складе",
      data: stocksData.value.map(i => i.quantity),
      backgroundColor: "rgba(59,130,246,0.5)"
    }
  ]
}));

const nextPage = () => { page.value++; fetchData(); };
const prevPage = () => { if(page.value>1) { page.value--; fetchData(); } };
</script>
