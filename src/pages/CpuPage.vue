<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import CpuTotalPercentAreaChart from "../components/CpuTotalPercentAreaChart.vue";
import CpuSinglePercentBarTickAlign from "../components/CpuSinglePercentBarTickAlign.vue";
import {WS_URL} from "../constant.ts";
import type {ICpu} from "../types/cpu.ts";

const ws = ref<WebSocket | null>(null);
const cpu = ref<ICpu | null>(null)

onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onopen = () => {
    console.log('WebSocket open');
  };

  ws.value.onmessage = (event) => {
    // const data = JSON.parse(event.data);
    // if(cpu){
    //   cpu.value = data.cpu;
    // }
    try {
      const data = JSON.parse(event.data);

      // 只有当 data.cpu 存在且是对象时才更新
      if (data.cpu && typeof data.cpu === 'object') {
        cpu.value = data.cpu;
      }
      // 如果 data.cpu 为 null 或不存在，保持当前值不变（避免闪烁）
    } catch (e) {
      console.error('JSON parse error:', e);
    }
  };

  ws.value.onclose = () => {
    console.log('WebSocket close');
  };

  ws.value.onerror = (error) => {
    console.error('WebSocket error:', error);
  };
})

onUnmounted(async () => {
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})
</script>

<template>
  <div  v-if="cpu !== null" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-3">
      <div class="flex flex-row items-center justify-between">
        <span class="text-sm"><strong>Arch:</strong>{{ cpu?.cpu_arch }}</span>
        <span class="text-sm"><strong>1M:</strong>{{ cpu?.one_load_avg.toFixed(2)}}</span>
        <span class="text-sm"><strong>5M:</strong>{{ cpu?.five_load_avg.toFixed(2) }}</span>
        <span class="text-sm"><strong>15M:</strong>{{ cpu?.fifteen_load_avg.toFixed(2) }}</span>
        <span class="text-sm"><strong>Cores:</strong>{{ cpu?.physical_core_count }}</span>
      </div>
    </div>
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">
      <CpuTotalPercentAreaChart :totalUsage="cpu.total_cpu_usage"/>
      <div class="divider"></div>
      <CpuSinglePercentBarTickAlign :cpucores="cpu.cpus"/>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>



