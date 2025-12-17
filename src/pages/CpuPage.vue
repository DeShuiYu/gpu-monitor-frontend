<script setup lang="ts">


import {onMounted, onUnmounted, ref} from "vue";
import CpuTotalPercentAreaChart from "../components/CpuTotalPercentAreaChart.vue";
import CpuSinglePercentBarTickAlign from "../components/CpuSinglePercentBarTickAlign.vue";
import {WS_URL} from "../constant.ts";


interface CpuCore {
  cpu_usage: number,
  name: string,
  brand: string,
  frequency: string,
  vendor_id: string,
}

interface CPU {
  total_cpu_usage: number,
  cpu_arch: string,
  physical_core_count: number,
  one_load_avg: number,
  five_load_avg: number,
  fifteen_load_avg: number,
  cpus: [CpuCore]
}


const ws = ref<WebSocket | null>(null);
const cpus = ref<CPU | null>(null)

onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onopen = () => {
    console.log('WebSocket连接已建立');
  };

  ws.value.onmessage = (event) => {
    const data = JSON.parse(event.data);
    cpus.value = data.cpu;
  };

  ws.value.onclose = () => {
    console.log('WebSocket连接已关闭');
  };

  ws.value.onerror = (error) => {
    console.error('WebSocket错误:', error);
  };
})

onUnmounted(async () => {
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})
</script>

<template>
  <div  v-if="cpus" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-1">
      <div class="flex flex-row items-center justify-between">
        <span class="text-sm"><strong>Arch:</strong>{{ cpus?.cpu_arch }}</span>
        <span class="text-sm"><strong>1M:</strong>{{ cpus?.one_load_avg }}</span>
        <span class="text-sm"><strong>5M:</strong>{{ cpus?.five_load_avg }}</span>
        <span class="text-sm"><strong>15M:</strong>{{ cpus?.fifteen_load_avg }}</span>
        <span class="text-sm"><strong>Cores:</strong>{{ cpus?.physical_core_count }}</span>
      </div>
    </div>
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">
      <CpuTotalPercentAreaChart :totalUsage="cpus.total_cpu_usage"/>
      <div class="divider"></div>
      <CpuSinglePercentBarTickAlign :cpucores="cpus.cpus"/>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">loading...</span>
  </div>
</template>

<style scoped>

</style>



