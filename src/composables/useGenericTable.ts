import { ref, computed, onMounted } from 'vue'
import type { ColDef } from 'ag-grid-community'
import { use_api } from '@/composables/use_api'
import { useFiltersStore } from '@/stores/useFiltersStore'
import { useGlobalLoaderStore } from '@/stores/useGlobalLoaderStore'
import type { IApiResponse } from '@/types/'

interface UseGenericTableOptions {
  endpoint: string
  columnDefs: ColDef[]
}

let isAppFirstLoad = true

export const useGenericTable = <T = any>(options: UseGenericTableOptions) => {
  const api = use_api()
  const filtersStore = useFiltersStore()
  const globalLoaderStore = useGlobalLoaderStore()
  
  const tableData = ref<IApiResponse | null>(null)
  const error = ref<string | null>(null)
  const isFirstLoad = ref(true)

  onMounted(() => {
    if (isFirstLoad.value && isAppFirstLoad) {
      globalLoaderStore.setPageLoading(options.endpoint, true)
    }
  })

  const fetchData = async () => {
    try {
      filtersStore.setLoading(true)
      error.value = null

      const params = {
        page: filtersStore.filters.page,
        limit: filtersStore.filters.limit,
        dateFrom: filtersStore.filters.dateFrom,
        dateTo: filtersStore.filters.dateTo
      }

      const response = await api.get(options.endpoint, params)
      
      if (response) {
        tableData.value = response as IApiResponse
      } else {
        throw new Error('Не удалось загрузить данные')
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Произошла ошибка при загрузке данных'
      console.error(`Error fetching ${options.endpoint}:`, err)
    } finally {
      filtersStore.setLoading(false)

      if (isFirstLoad.value && isAppFirstLoad) {
        globalLoaderStore.setPageLoading(options.endpoint, false)
        isAppFirstLoad = false
      }
      
      if (isFirstLoad.value) {
        isFirstLoad.value = false
      }
    }
  }

  const data = computed<T[]>(() => tableData.value?.data || [])
  const meta = computed(() => tableData.value?.meta)
  const links = computed(() => tableData.value?.links)
  const loading = computed(() => filtersStore.loading)

  return {
    tableData,
    data,
    meta,
    links,
    loading,
    error,
    columnDefs: options.columnDefs,

    fetchData
  }
} 