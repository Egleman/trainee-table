<script setup lang="ts">
import type { ColDef } from 'ag-grid-community'
import BasePageApp from '@/components/base-page/BasePageApp.vue'

// Определение колонок для заказов
const columnDefs: ColDef[] = [
  {
    field: 'g_number',
    headerName: 'Номер заказа',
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
    field: 'discount_percent',
    headerName: 'Скидка %',
    width: 120,
    filter: false,
    type: 'numericColumn',
    valueFormatter: (params) => {
      if (params.value === null || params.value === undefined) return ''
      return `${params.value}%`
    }
  },
  {
    field: 'warehouse_name',
    headerName: 'Склад',
    width: 180,
    filter: false,
  },
  {
    field: 'oblast',
    headerName: 'Область',
    width: 150,
    filter: false,
  },
  {
    field: 'income_id',
    headerName: 'ID дохода',
    width: 120,
    filter: false,
    type: 'numericColumn',
  },
  {
    field: 'nm_id',
    headerName: 'NM ID',
    width: 120,
    filter: false,
    type: 'numericColumn'
  },
  {
    field: 'subject',
    headerName: 'Предмет',
    width: 150,
    filter: false,
  },
  {
    field: 'category',
    headerName: 'Категория',
    width: 150,
    filter: false,
  },
  {
    field: 'brand',
    headerName: 'Бренд',
    width: 120,
    filter: false,
  },
  {
    field: 'is_cancel',
    headerName: 'Отменен',
    width: 100,
    filter: false,
    valueFormatter: (params) => {
      return params.value ? 'Да' : 'Нет'
    }
  }
]
</script>

<template>
    <BasePageApp
        endpoint="orders"
        pageTitle="Заказы"
        :columnDefs="columnDefs"
        chartKey="discount_percent"
        groupKey="warehouse_name"
    />
</template>
