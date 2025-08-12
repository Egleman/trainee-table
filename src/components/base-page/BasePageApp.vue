<script setup lang="ts">
import { onMounted, computed } from 'vue'
import TableApp from '@/components/table/TableApp.vue'
import FiltersPanel from '@/components/filters/FiltersPanel.vue'
import PaginationControls from '@/components/pagination/PaginationControls.vue'
import { useGenericTable } from '@/composables/useGenericTable'
import type { ColDef } from 'ag-grid-community'
import type { IStockDatum } from '@/types/'
import ErrorTable from '@/components/error/ErrorTable.vue'
import PageHeaderApp from '@/components/page-header/PageHeaderApp.vue'

import { Bar } from 'vue-chartjs'

const { endpoint, pageTitle, columnDefs, chartKey, groupKey } = defineProps<{
    endpoint: string
    pageTitle: string,
    columnDefs: ColDef[]
    chartKey?: string
    groupKey?: string
}>()

const optionsGraph = {
  responsive: true,
  maintainAspectRatio: false
}

const {
    data,
    meta,
    loading,
    error,
    columnDefs: tableColumnDefs,
    fetchData,
} = useGenericTable<IStockDatum>({
    endpoint: endpoint,
    columnDefs
})

// Создаем данные для графика на основе chartKey
const dataGraph = computed(() => {
    if (!data.value || !chartKey || !groupKey) {
        return {
            labels: [],
            datasets: [{
                label: 'No Data',
                backgroundColor: '#f87979',
                data: []
            }]
        }
    }

    // Группируем данные по указанному ключу группировки
    const groupedData: { [key: string]: number } = {}
    
    data.value.forEach((item: any) => {
        const groupValue = item[groupKey] || 'Unknown'
        const chartValue = Number(item[chartKey]) || 0
        
        groupedData[groupValue] = (groupedData[groupValue] || 0) + chartValue
    })

    const labels = Object.keys(groupedData)
    const chartData = Object.values(groupedData)

    return {
        labels,
        datasets: [{
            label: `${chartKey.charAt(0).toUpperCase() + chartKey.slice(1)} by ${groupKey}`,
            backgroundColor: '#f87979',
            data: chartData
        }]
    }
})

// Загружаем данные при монтировании компонента
onMounted(() => {
    fetchData()
})

// Обработчики событий от компонентов фильтров и пагинации
const handleFiltersChanged = () => {
    fetchData()
}

const handlePageChanged = () => {
    fetchData()
}
</script>
<template>
  <div class="page">
    <PageHeaderApp>{{ pageTitle  }}</PageHeaderApp>

    <FiltersPanel @filters-changed="handleFiltersChanged" />

    <ErrorTable v-if="error" :error="error" @fetchData="fetchData" />

    <div v-if="!error" class="table-wrapper" :class="{block: !chartKey && !groupKey}">
        <div class="table-section">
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
        <div class="table-graph" v-if="chartKey && groupKey">
            <Bar :data="dataGraph" :options="optionsGraph" />
        </div>
    </div>

  </div>
</template>
