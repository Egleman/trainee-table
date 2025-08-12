<script setup lang="ts">
const { error = '' } = defineProps<{
    error?: string
}>()

const emit = defineEmits(['fetchData'])
</script>

<template>
    <div v-if="error" class="error-message">
      <div class="error-content">
        <h3>Ошибка загрузки данных</h3>
        <p>{{ error }}</p>
        <button @click="emit('fetchData')" class="retry-button">
          Попробовать еще раз
        </button>
      </div>
    </div>
</template>