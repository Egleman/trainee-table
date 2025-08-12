<script setup lang="ts">
import type { ColDef } from 'ag-grid-community'
import BasePageApp from '@/components/base-page/BasePageApp.vue'

// Определение колонок для доходов
const columnDefs: ColDef[] = [
  {
    field: 'income_id',
    headerName: 'ID дохода',
    width: 120,
    filter: false,
    type: 'numericColumn',
  },
  {
    field: 'number',
    headerName: 'Номер',
    width: 150,
    filter: false,
  },
  {
    field: 'date',
    headerName: 'Дата',
    width: 150,
    filter: false,
    valueFormatter: (params) => {
      if (!params.value) return ''
      return new Date(params.value).toLocaleDateString('ru-RU')
    }
  },
  {
    field: 'last_change_date',
    headerName: 'Дата изменения',
    width: 160,
    filter: false,
    valueFormatter: (params) => {
      if (!params.value) return ''
      return new Date(params.value).toLocaleDateString('ru-RU')
    }
  },
  {
    field: 'supplier_article',
    headerName: 'Артикул поставщика',
    width: 180,
    filter: false,
  },
  {
    field: 'tech_size',
    headerName: 'Размер',
    width: 100,
    filter: false,
  },
  {
    field: 'barcode',
    headerName: 'Штрихкод',
    width: 150,
    filter: false,
    type: 'numericColumn'
  },
  {
    field: 'quantity',
    headerName: 'Количество',
    width: 120,
    filter: false,
    type: 'numericColumn'
  },
  {
    field: 'total_price',
    headerName: 'Общая стоимость',
    width: 150,
    filter: false,
    type: 'numericColumn',
    valueFormatter: (params) => {
      if (!params.value) return ''
      return `${parseFloat(params.value).toFixed(2)} ₽`
    }
  },
  {
    field: 'date_close',
    headerName: 'Дата закрытия',
    width: 150,
    filter: false,
    valueFormatter: (params) => {
      if (!params.value) return ''
      return new Date(params.value).toLocaleDateString('ru-RU')
    }
  },
  {
    field: 'warehouse_name',
    headerName: 'Склад',
    width: 180,
    filter: false,
  },
  {
    field: 'nm_id',
    headerName: 'NM ID',
    width: 120,
    filter: false,
    type: 'numericColumn'
  }
]
</script>

<template>
    <BasePageApp
        endpoint="incomes"
        pageTitle="Доходы"
        :columnDefs="columnDefs"
        chartKey="quantity"
        groupKey="warehouse_name"
    />
</template>