<template>
  <div>
    <h2>Incomes</h2>
    <Filters :fields="['name', 'category']" @update:filters="f => filters = f" />
    <ChartComponent :data="filteredData" xField="name" yField="amount" />
    <DataTable :data="data" :filters="filters" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import Filters from '../components/Filters.vue'
import ChartComponent from '../components/ChartComponent.vue'
import DataTable from '../components/DataTable.vue'

const data = ref<any[]>([])
const filters = ref<Record<string, string>>({})

onMounted(async () => {
  const res = await fetch('https://example.com/api/incomes')
  data.value = await res.json()
})

const filteredData = computed(() =>
  data.value.filter(item =>
    Object.entries(filters.value).every(([key, val]) =>
      !val || String(item[key]).toLowerCase().includes(val.toLowerCase())
    )
  )
)
</script>
