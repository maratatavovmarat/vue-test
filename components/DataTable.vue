<template>
  <table border="1" cellpadding="5" cellspacing="0">
    <thead>
      <tr>
        <th v-for="key in headers" :key="key">{{ key }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in paginatedData" :key="row.id">
        <td v-for="key in headers" :key="key">{{ row[key] }}</td>
      </tr>
    </tbody>
  </table>

  <div style="margin-top: 1rem;">
    <button @click="prevPage" :disabled="page === 1">← Prev</button>
    <span> Page {{ page }} </span>
    <button @click="nextPage" :disabled="endIndex >= filtered.length">Next →</button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  data: any[]
  filters: Record<string, string>
}>()

const pageSize = 5
const page = ref(1)

const filtered = computed(() => {
  return props.data.filter(item =>
    Object.entries(props.filters).every(([key, val]) =>
      !val || String(item[key]).toLowerCase().includes(val.toLowerCase())
    )
  )
})

const headers = computed(() => props.data.length ? Object.keys(props.data[0]) : [])

const startIndex = computed(() => (page.value - 1) * pageSize)
const endIndex = computed(() => page.value * pageSize)
const paginatedData = computed(() => filtered.value.slice(startIndex.value, endIndex.value))

const nextPage = () => {
  if (endIndex.value < filtered.value.length) page.value++
}
const prevPage = () => {
  if (page.value > 1) page.value--
}

watch(() => props.filters, () => {
  page.value = 1
}, { deep: true })
</script>
