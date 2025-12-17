import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import {createMemoryHistory, createRouter} from "vue-router";
import HomePage from "./pages/HomePage.vue";
import CpuPage from "./pages/CpuPage.vue";
import GpuPage from "./pages/GpuPage.vue";
import MemPage from "./pages/MemPage.vue";
import StoragePage from "./pages/StoragePage.vue";
import ProcessPage from "./pages/ProcessPage.vue";
import ContainerPage from "./pages/ContainerPage.vue";


const routes = [
    { path: '/', component: HomePage },
    { path: '/cpu', component: CpuPage },
    { path: '/mem', component: MemPage },
    { path: '/disk', component: StoragePage },
    { path: '/process', component: ProcessPage },
    { path: '/gpu', component: GpuPage },
    { path: '/container', component: ContainerPage },
]
const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

createApp(App)
    .use(router)
    .mount('#app')
