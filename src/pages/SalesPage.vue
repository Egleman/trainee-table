<script setup lang="ts">
import type { ColDef } from 'ag-grid-community'
import BasePageApp from '@/components/base-page/BasePageApp.vue'

// Определение колонок для продаж
const columnDefs: ColDef[] = [
  {
    field: 'sale_id',
    headerName: 'ID продажи',
    width: 120,
    filter: false,
  },
  {
    field: 'g_number',
    headerName: 'Номер поставки',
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
      if (!params.value) return ''
      return `${parseFloat(params.value).toFixed(2)}%`
    }
  },
  {
    field: 'finished_price',
    headerName: 'Итоговая цена',
    width: 150,
    filter: false,
    type: 'numericColumn',
    valueFormatter: (params) => {
      if (!params.value) return ''
      return `${parseFloat(params.value).toFixed(2)} ₽`
    }
  },
  {
    field: 'price_with_disc',
    headerName: 'Цена со скидкой',
    width: 150,
    filter: false,
    type: 'numericColumn',
    valueFormatter: (params) => {
      if (!params.value) return ''
      return `${parseFloat(params.value).toFixed(2)} ₽`
    }
  },
  {
    field: 'for_pay',
    headerName: 'К доплате',
    width: 120,
    filter: false,
    type: 'numericColumn',
    valueFormatter: (params) => {
      if (!params.value) return ''
      return `${parseFloat(params.value).toFixed(2)} ₽`
    }
  },
  {
    field: 'warehouse_name',
    headerName: 'Склад',
    width: 180,
    filter: false,
  },
  {
    field: 'country_name',
    headerName: 'Страна',
    width: 120,
    filter: false,
  },
  {
    field: 'oblast_okrug_name',
    headerName: 'Область/Округ',
    width: 160,
    filter: false,
  },
  {
    field: 'region_name',
    headerName: 'Регион',
    width: 150,
    filter: false,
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
    field: 'nm_id',
    headerName: 'NM ID',
    width: 120,
    filter: false,
    type: 'numericColumn'
  },
  {
    field: 'is_supply',
    headerName: 'Поставка',
    width: 100,
    filter: false,
    valueFormatter: (params) => {
      return params.value ? 'Да' : 'Нет'
    }
  },
  {
    field: 'is_realization',
    headerName: 'Реализация',
    width: 120,
    filter: false,
    valueFormatter: (params) => {
      return params.value ? 'Да' : 'Нет'
    }
  }
]
</script>

<template>
    <BasePageApp
        endpoint="sales"
        pageTitle="Продажи"
        :columnDefs="columnDefs"
        chartKey="for_pay"
        groupKey="warehouse_name"
    />
</template>