<script setup lang="ts">
import { useGlobalLoaderStore } from '@/stores/useGlobalLoaderStore'
import { storeToRefs } from 'pinia'
import { watch, onMounted } from 'vue'

const globalLoaderStore = useGlobalLoaderStore()
const { isInitialLoading } = storeToRefs(globalLoaderStore)

// Защита от зависания loader'а - автоматически скрываем через 10 секунд
let timeoutId: ReturnType<typeof setTimeout> | null = null

watch(isInitialLoading, (newValue) => {
  if (newValue) {
    // Показался loader - ставим таймаут
    timeoutId = setTimeout(() => {
      console.warn('Global loader auto-hide after 10 seconds')
      globalLoaderStore.forceHideLoader()
    }, 10000)
  } else {
    // Скрылся loader - очищаем таймаут
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
  }
})

onMounted(() => {
  // При монтировании компонента также проверяем состояние
  if (isInitialLoading.value) {
    timeoutId = setTimeout(() => {
      console.warn('Global loader auto-hide after 10 seconds')
      globalLoaderStore.forceHideLoader()
    }, 10000)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="isInitialLoading" class="global-loader-overlay">
        <div class="global-loader-content">
          <div class="loader-spinner"></div>
          <div class="loader-text">Загрузка данных...</div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
@use './global-loader.scss' as globalLoader;
</style> 