<script setup lang="ts">
import { AgGridVue } from "ag-grid-vue3";
import type { ColDef } from 'ag-grid-community';

const { rowData = [], columnDefs = [], loading = false, height = '500px' } = defineProps<{
    rowData?: any[]
    columnDefs?: ColDef[]
    loading?: boolean
    height?: string
}>()

// Настройки по умолчанию для ag-grid
const defaultColDef: ColDef = {
  sortable: true,
  filter: false, // Отключаем кнопку фильтра (воронку) в заголовках
  resizable: true,
  flex: 1,
  minWidth: 100
}

const gridOptions = {
  suppressCellFocus: true,
  suppressRowHoverHighlight: false,
  rowSelection: 'multiple',
  animateRows: true,
  enableRangeSelection: true,
  pagination: false, // Отключаем встроенную пагинацию ag-grid, будем использовать серверную
  domLayout: 'normal',
}
</script>

<template>
  <div class="table-container">
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner">Загрузка...</div>
    </div>
    
    <ag-grid-vue
      :rowData="rowData"
      :columnDefs="columnDefs"
      :defaultColDef="defaultColDef"
      :gridOptions="gridOptions"
      :style="{ height: height }"
    />
  </div>
</template>

<style scoped lang="scss">
@use './table-app.scss' as tableApp;
</style>