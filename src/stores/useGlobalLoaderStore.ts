import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGlobalLoaderStore = defineStore('globalLoader', () => {
  // State
  const isInitialLoading = ref(false)
  const loadingPages = ref<Set<string>>(new Set())
  
  // Actions
  const setPageLoading = (pageName: string, loading: boolean) => {
    if (loading) {
      loadingPages.value.add(pageName)
    } else {
      loadingPages.value.delete(pageName)
    }
    
    // Если есть хотя бы одна загружающаяся страница, показываем глобальный loader
    isInitialLoading.value = loadingPages.value.size > 0
  }
  
  const resetLoader = () => {
    loadingPages.value.clear()
    isInitialLoading.value = false
  }
  
  // Принудительно скрываем loader (для экстренных случаев)
  const forceHideLoader = () => {
    isInitialLoading.value = false
  }
  
  return {
    // State
    isInitialLoading,
    loadingPages,
    
    // Actions
    setPageLoading,
    resetLoader,
    forceHideLoader
  }
}) 