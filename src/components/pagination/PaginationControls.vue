<script setup lang="ts">
import { useFiltersStore } from '@/stores/useFiltersStore'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import type { IMeta } from '@/types/api-response'


const { meta } = defineProps<{
  meta?: IMeta
}>()


const filtersStore = useFiltersStore()
const { filters } = storeToRefs(filtersStore)

const emit = defineEmits<{
  'page-changed': []
}>()

const currentPage = computed(() => meta?.current_page || filters.value.page)
const lastPage = computed(() => meta?.last_page || 1)
const total = computed(() => meta?.total || 0)
const from = computed(() => meta?.from || 0)
const to = computed(() => meta?.to || 0)

const canGoPrev = computed(() => currentPage.value > 1)
const canGoNext = computed(() => currentPage.value < lastPage.value)

const goToPage = (page: number) => {
  if (page >= 1 && page <= lastPage.value) {
    filtersStore.setPage(page)
    emit('page-changed')
  }
}

const goToPrev = () => {
  if (canGoPrev.value) {
    goToPage(currentPage.value - 1)
  }
}

const goToNext = () => {
  if (canGoNext.value) {
    goToPage(currentPage.value + 1)
  }
}

const goToFirst = () => {
  goToPage(1)
}

const goToLast = () => {
  goToPage(lastPage.value)
}

// Генерируем список страниц для отображения
const visiblePages = computed(() => {
  const current = currentPage.value
  const last = lastPage.value
  const delta = 2 // Показываем по 2 страницы слева и справа от текущей

  const range = []
  const rangeWithDots = []

  // Всегда показываем первую страницу
  range.push(1)

  // Добавляем страницы вокруг текущей
  for (let i = Math.max(2, current - delta); i <= Math.min(last - 1, current + delta); i++) {
    range.push(i)
  }

  // Всегда показываем последнюю страницу если она больше 1
  if (last > 1) {
    range.push(last)
  }

  // Убираем дубликаты и сортируем
  const uniqueRange = [...new Set(range)].sort((a, b) => a - b)

  // Добавляем точки между несвязанными страницами
  let prev = 0
  for (const page of uniqueRange) {
    if (page - prev > 1) {
      rangeWithDots.push('...')
    }
    rangeWithDots.push(page)
    prev = page
  }

  return rangeWithDots
})
</script>

<template>
  <div class="pagination-controls" v-if="total > 0">
    <div class="pagination-info">
      Показано {{ from }} - {{ to }} из {{ total }} записей
    </div>
    
    <div class="pagination-buttons">
      <button 
        @click="goToFirst" 
        :disabled="!canGoPrev"
        class="pagination-btn"
        title="Первая страница"
      >
        ⟪
      </button>
      
      <button 
        @click="goToPrev" 
        :disabled="!canGoPrev"
        class="pagination-btn"
        title="Предыдущая страница"
      >
        ⟨
      </button>

      <template v-for="(page, index) in visiblePages" :key="index">
        <span v-if="page === '...'" class="pagination-dots">...</span>
        <button 
          v-else
          @click="goToPage(page as number)"
          :class="['pagination-btn', { active: page === currentPage }]"
        >
          {{ page }}
        </button>
      </template>

      <button 
        @click="goToNext" 
        :disabled="!canGoNext"
        class="pagination-btn"
        title="Следующая страница"
      >
        ⟩
      </button>
      
      <button 
        @click="goToLast" 
        :disabled="!canGoNext"
        class="pagination-btn"
        title="Последняя страница"
      >
        ⟫
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use './pagination-control.scss' as paginationControl;
</style> 