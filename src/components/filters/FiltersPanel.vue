<script setup lang="ts">
import { useFiltersStore } from '@/stores/useFiltersStore'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const filtersStore = useFiltersStore()
const { filters } = storeToRefs(filtersStore)

const limitOptions = [
  { value: 5, label: '5' },
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: 50, label: '50' },
  { value: 100, label: '100' }
]

// Получаем сегодняшнюю дату в формате YYYY-MM-DD
const today = computed(() => {
  return new Date().toISOString().split('T')[0]
})

// Эмиты для уведомления родительского компонента о изменениях
const emit = defineEmits<{
  'filters-changed': []
}>()

// Методы для обновления фильтров
const updateLimit = (event: Event) => {
  const target = event.target as HTMLSelectElement
  filtersStore.setLimit(Number(target.value))
  emit('filters-changed')
}

const updateDateFrom = (event: Event) => {
  const target = event.target as HTMLInputElement
  filtersStore.setDateFrom(target.value)
  emit('filters-changed')
}

const updateDateTo = (event: Event) => {
  const target = event.target as HTMLInputElement
  filtersStore.setDateTo(target.value)
  emit('filters-changed')
}

const resetFilters = () => {
  filtersStore.resetFilters()
  emit('filters-changed')
}
</script>

<template>
  <div class="filters-panel">
    <div class="filters-row">
      <div class="filter-group">
        <label for="limit">Записей на странице:</label>
        <select 
          id="limit" 
          :value="filters.limit" 
          @change="updateLimit"
          class="filter-input"
        >
          <option v-for="option in limitOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label for="dateFrom">Дата от:</label>
        <input 
          id="dateFrom"
          type="date" 
          :value="filters.dateFrom" 
          :min="today"
          @change="updateDateFrom"
          class="filter-input"
        />
      </div>

      <div class="filter-group">
        <label for="dateTo">Дата до:</label>
        <input 
          id="dateTo"
          type="date" 
          :value="filters.dateTo" 
          :min="filters.dateFrom"
          @change="updateDateTo"
          class="filter-input"
        />
      </div>

      <div class="filter-group">
        <button @click="resetFilters" class="reset-button">
          Сбросить фильтры
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use './filter-panels.scss' as filterPanels;
</style> 