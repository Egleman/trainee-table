import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface IFilters {
  page: number
  limit: number
  dateFrom: string
  dateTo: string
}

// Функция для получения сегодняшней даты в формате YYYY-MM-DD
const getTodayDate = () => new Date().toISOString().split('T')[0]

export const useFiltersStore = defineStore('filters', () => {
  // State
  const filters = ref<IFilters>({
    page: 1,
    limit: 10,
    dateFrom: '2025-01-01',
    dateTo: getTodayDate()
  })

  const loading = ref(false)

  // Getters
  const queryParams = computed(() => ({
    page: filters.value.page,
    limit: filters.value.limit,
    dateFrom: filters.value.dateFrom,
    dateTo: filters.value.dateTo
  }))

  const queryString = computed(() => {
    const params = new URLSearchParams()
    params.append('page', filters.value.page.toString())
    params.append('limit', filters.value.limit.toString())
    params.append('dateFrom', filters.value.dateFrom)
    params.append('dateTo', filters.value.dateTo)
    return params.toString()
  })

  // Actions
  const setPage = (page: number) => {
    filters.value.page = page
  }

  const setLimit = (limit: number) => {
    filters.value.limit = limit
    filters.value.page = 1 // Сбрасываем на первую страницу при изменении лимита
  }

  const setDateFrom = (date: string) => {
    filters.value.dateFrom = date
    filters.value.page = 1 // Сбрасываем на первую страницу при изменении фильтра
  }

  const setDateTo = (date: string) => {
    filters.value.dateTo = date
    filters.value.page = 1 // Сбрасываем на первую страницу при изменении фильтра
  }

  const setFilters = (newFilters: Partial<IFilters>) => {
    Object.assign(filters.value, newFilters)
  }

  const resetFilters = () => {
    filters.value = {
      page: 1,
      limit: 10,
      dateFrom: '2025-01-01',
      dateTo: getTodayDate()
    }
  }

  const setLoading = (state: boolean) => {
    loading.value = state
  }

  const nextPage = () => {
    filters.value.page += 1
  }

  const prevPage = () => {
    if (filters.value.page > 1) {
      filters.value.page -= 1
    }
  }

  return {
    // State
    filters,
    loading,
    
    // Getters
    queryParams,
    queryString,
    
    // Actions
    setPage,
    setLimit,
    setDateFrom,
    setDateTo,
    setFilters,
    resetFilters,
    setLoading,
    nextPage,
    prevPage
  }
}) 