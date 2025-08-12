import { createApp } from 'vue'
import './assets/scss/style.scss'
import App from './App.vue'
import router from './router/router'
import pinia from './stores'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'

import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale
} from 'chart.js'

  
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

ModuleRegistry.registerModules([AllCommunityModule]);

const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')
