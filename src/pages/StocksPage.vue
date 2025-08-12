<script setup lang="ts">
import type { ColDef } from 'ag-grid-community'
import BasePageApp from '@/components/base-page/BasePageApp.vue'

// Определение колонок для остатков
const columnDefs: ColDef[] = [
  {
    field: 'stock_id',
    headerName: 'ID остатка',
    width: 120,
    filter: false,
    type: 'numericColumn',
  },
  {
    field: 'warehouse',
    headerName: 'Склад',
    width: 180,
    filter: false,
  },
  {
    field: 'product_name',
    headerName: 'Товар',
    width: 200,
    filter: false,
  },
  {
    field: 'quantity',
    headerName: 'Количество',
    width: 120,
    filter: false,
    type: 'numericColumn'
  },
  {
    field: 'reserved',
    headerName: 'Зарезервировано',
    width: 150,
    filter: false,
    type: 'numericColumn'
  }
]

</script>

<template>
    <BasePageApp
        endpoint="stocks"
        pageTitle="Остатки"
        :columnDefs="columnDefs"
    />
  <!-- <div class="stocks-page">
    <PageHeaderApp>Остатки</PageHeaderApp>

    <FiltersPanel @filters-changed="handleFiltersChanged" />

    <ErrorTable v-if="error" :error="error" @fetchData="fetchData" />

    <div v-else class="table-section">
      <TableApp 
        :rowData="data"
        :columnDefs="tableColumnDefs"
        :loading="loading"
        height="600px"
      />

      <PaginationControls 
        :meta="meta"
        @page-changed="handlePageChanged"
      />
    </div>
  </div> -->
</template>