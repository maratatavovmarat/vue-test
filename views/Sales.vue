<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-4">📊 Продажи</h1>

    <div class="mb-6 bg-white p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-semibold mb-4 text-green-700">График продаж</h2>
      <ChartComponent v-if="salesData.length" :data="chartData" />
      <p v-else>Загрузка графика...</p>
    </div>

    <div class="bg-white p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-semibold mb-4 text-green-700">Таблица данных</h2>
      <table class="w-full table-auto border-collapse border border-gray-200">
        <thead>
          <tr class="bg-green-100">
            <th class="border px-4 py-2">Товар</th>
            <th class="border px-4 py-2">Количество</th>
            <th class="border px-4 py-2">Регион</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in salesData" :key="item.id">
            <td class="border px-4 py-2">{{ item.name }}</td>
            <td class="border px-4 py-2">{{ item.amount }}</td>
            <td class="border px-4 py-2">{{ item.region }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import api from "../api";
import ChartComponent from "../components/ChartComponent.vue";

const salesData = ref([]);

onMounted(async () => {
  try {
    const res = await api.getSales();
    salesData.value = res.data.data || res.data;
  } catch (e) {
    console.error("Ошибка загрузки sales", e);
  }
});

const chartData = computed(() => ({
  labels: salesData.value.map(i => i.name),
  datasets: [
    {
      label: "Количество продаж",
      data: salesData.value.map(i => i.amount),
      backgroundColor: "rgba(34,197,94,0.5)"
    }
  ]
}));
</script>
