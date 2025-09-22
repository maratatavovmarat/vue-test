<template>
  <div style="margin-bottom: 1rem;">
    <label v-for="field in fields" :key="field" style="margin-right: 1rem;">
      {{ field }}:
      <input v-model="localFilters[field]" placeholder="filter..." />
    </label>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'

const props = defineProps<{ fields: string[] }>()
const emit = defineEmits(['update:filters'])

const localFilters = reactive<Record<string, string>>({})

props.fields.forEach(field => localFilters[field] = '')

watch(localFilters, () => {
  emit('update:filters', { ...localFilters })
}, { deep: true })
</script>
