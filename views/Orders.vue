<template>
  <div class="page-wrapper">
    <div class="page-card">
      <h2 class="page-title">Заказы (Orders)</h2>

      <div class="filters-panel">
        <label class="filter-label">
          Product:
          <input v-model="filters.product" placeholder="Введите продукт" />
        </label>
        <label class="filter-label">
          Status:
          <input v-model="filters.status" placeholder="Введите статус" />
        </label>
      </div>

      <div class="chart-box">
        <canvas ref="canvasRef"></canvas>
      </div>

      <table class="styled-table">
        <thead>
          <tr>
            <th v-for="key in tableHeaders" :key="key">{{ key }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in paginatedData" :key="item.id">
            <td v-for="key in tableHeaders" :key="key">{{ item[key] }}</td>
          </tr>
        </tbody>
      </table>

      <div class="pagination-wrapper">
        <button @click="prevPage" :disabled="page === 1" class="pagination-btn">← Назад</button>
        <span class="page-info">Страница {{ page }} из {{ totalPages }}</span>
        <button @click="nextPage" :disabled="page === totalPages" class="pagination-btn">Вперёд →</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch } from 'vue'
import {
  Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip
} from 'chart.js'

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip)

const data = ref<any[]>([])
const filters = reactive<{ product: string; status: string }>({ product: '', status: '' })

const page = ref(1)
const pageSize = 6

const fetchOrders = async () => {
  try {
    const res = await fetch('http://109.73.206.144:6969/orders', {
      headers: {
        'Authorization': `Bearer E6kUTYrYwZq2tN4QEtyzsbEBk3ie`
      }
    })
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    const json = await res.json()
    data.value = json
  } catch (err) {
    console.error('Ошибка при получении данных:', err)
  }
}

onMounted(fetchOrders)

const filteredData = computed(() =>
  data.value.filter(item => {
    const matchesProduct = !filters.product || String(item.product).toLowerCase().includes(filters.product.toLowerCase())
    const matchesStatus = !filters.status || String(item.status).toLowerCase().includes(filters.status.toLowerCase())
    return matchesProduct && matchesStatus
  })
)

const totalPages = computed(() => Math.ceil(filteredData.value.length / pageSize))
const paginatedData = computed(() =>
  filteredData.value.slice((page.value - 1) * pageSize, page.value * pageSize)
)

const nextPage = () => {
  if (page.value < totalPages.value) page.value++
}
const prevPage = () => {
  if (page.value > 1) page.value--
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
let chart: Chart | null = null

const renderChart = () => {
  if (!canvasRef.value) return
  if (chart) chart.destroy()

  chart = new Chart(canvasRef.value, {
    type: 'bar',
    data: {
      labels: filteredData.value.map(item => item.product),
      datasets: [
        {
          label: 'Количество',
          data: filteredData.value.map(item => item.quantity),
          backgroundColor: 'rgba(52, 152, 219, 0.7)'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#34495e', font: { size: 14 } } }
      },
      scales: {
        x: { ticks: { color: '#34495e' } },
        y: { ticks: { color: '#34495e' } }
      }
    }
  })
}

watch(filteredData, () => {
  renderChart()
})

const tableHeaders = computed(() =>
  data.value.length ? Object.keys(data.value[0]) : []
)
</script>

<style scoped>
.page-wrapper {
  background: #f0f3f7;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 3rem 1rem;
  box-sizing: border-box;
}

.page-card {
  background: #fff;
  border-radius: 14px;
  padding: 2.5rem 3rem;
  max-width: 900px;
  width: 100%;
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
}

.page-title {
  color: #2c3e50;
  font-weight: 700;
  font-size: 2.4rem;
  margin: 0 0 1rem 0;
  text-align: center;
}

.filters-panel {
  display: flex;
  gap: 1.6rem;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-label {
  display: flex;
  flex-direction: column;
  font-weight: 600;
  color: #34495e;
  font-size: 1rem;
  width: 200px;
}

.filter-label input {
  margin-top: 6px;
  padding: 8px 14px;
  font-size: 1rem;
  border: 1.5px solid #bdc3c7;
  border-radius: 8px;
  transition: border-color 0.3s ease;
}

.filter-label input:focus {
  border-color: #2980b9;
  outline: none;
  box-shadow: 0 0 6px rgba(41, 128, 185, 0.5);
}

.chart-box {
  height: 320px;
  border: 1px solid #d1d8e0;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}

.styled-table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0 8px 20px rgba(0,0,0,0.05);
  border-radius: 10px;
  overflow: hidden;
}

.styled-table thead tr {
  background: #3498db;
  color: #fff;
  text-align: left;
  font-weight: 700;
  font-size: 1.1rem;
}

.styled-table th,
.styled-table td {
  padding: 14px 18px;
}

.styled-table tbody tr {
  border-bottom: 1px solid #eee;
  background-color: #fff;
  transition: background-color 0.3s ease;
}

.styled-table tbody tr:nth-child(even) {
  background-color: #f7fbff;
}

.styled-table tbody tr:hover {
  background-color: #d6eaff;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.6rem;
  margin-top: 1rem;
}

.pagination-btn {
  background: #2980b9;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  user-select: none;
}

.pagination-btn:hover:not(:disabled) {
  background-color: #1c5980;
}

.pagination-btn:disabled {
  background-color: #a4b0be;
  cursor: not-allowed;
}

.page-info {
  font-weight: 600;
  color: #34495e;
  font-size: 1.1rem;
  user-select: none;
}

@media (max-width: 600px) {
  .filters-panel {
    flex-direction: column;
    align-items: center;
  }

  .filter-label {
    width: 100%;
    max-width: 300px;
  }
}
</style>
