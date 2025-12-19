<script setup lang="ts">


import {onMounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import HomeCpuPercentGauge from "../components/HomeCpuPercentGauge.vue";
import HomeMemPercentGauge from "../components/HomeMemPercentGauge.vue";
import HomeDiskPercentGauge from "../components/HomeDiskPercentGauge.vue";
import {formatSeconds} from "../utils.ts";
import HomeGpuTempGauge from "../components/HomeGpuTempGauge.vue";
import HomeGpuUtilGauge from "../components/HomeGpuUtilGauge.vue";
import HomeGpuMemUtilGauge from "../components/HomeGpuMemUtilGauge.vue";
import type {ISystem} from "../types/system.ts";

const ws = ref<WebSocket | null>(null);
const system = ref<ISystem | null>(null);
onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onopen = () => {
    console.log('WebSocket open');
  };
  ws.value.onmessage = (event) => {
    system.value = JSON.parse(event.data);
  };
  ws.value.onclose = () => {
    console.log('WebSocket close');
  };
  ws.value.onerror = (error) => {
    console.error('WebSocket error:', error);
  }
})


</script>

<template>
  <div v-if="system" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">
      <div class="card card-border bg-base-100 shadow-sm p-1">
        <div class="flex flex-row items-center justify-between">
          <span class="text-sm"><strong>Host:</strong>{{ system?.host_name }}</span>
          <span class="text-sm"><strong>Os:</strong>{{ system?.long_os_version }}</span>
          <span class="text-sm"><strong>Kernel:</strong>{{ system?.kernel_long_version }}</span>
          <span class="text-sm"><strong>Uptime:</strong>{{ formatSeconds(system?.uptime || 0) }}</span>
        </div>
      </div>
      <div class="w-full">
        <HomeCpuPercentGauge :dataPercent="system?.cpu.total_cpu_usage || 0" title="CPU(%)"/>
      </div>

      <div class="grid sm:grid-cols-1 lg:grid-cols-2">
        <HomeMemPercentGauge :dataPercent="system?.memory.mem_percent || 0" title="MEM(%)"/>
        <HomeMemPercentGauge :dataPercent="system?.swap.swap_percent || 0" title="SWAP(%)"/>
      </div>
      <div class="divider"></div>
      <div
          class="grid lg:grid-cols-3 sm:grid-cols-1 ">
        <div v-for="(d,key) in system?.disk"
             :key="key"
             class="flex flex-col items-center justify-center"
        >
          <span class="text-sm"><strong>{{ d.name }}</strong></span>
          <HomeDiskPercentGauge
              :title="`Disk${key+1} Usage(%)`"
              :dataPercent="d.space_usage"/>
        </div>
      </div>
      <div v-if="system?.gpu" class="flex flex-col w-full">
        <div class="divider"></div>
        <div v-for="(gpucore,key) in system?.gpu.gpus"
             :key="key"
             class="flex flex-col w-full">
          <div class="flex flex-col items-center">
            <span class="text-sm"><strong>{{ gpucore.name }}</strong></span>
            <span class="text-sm">{{ gpucore.pci_info.bus_id }}</span>
          </div>
          <div class="flex flex-col lg:flex-row items-center justify-center">
            <HomeGpuUtilGauge :gpuUsage="gpucore.util" class="flex-1"/>
            <HomeGpuMemUtilGauge :gpuMemUsage="gpucore.mutil" class="flex-1"/>
            <HomeGpuTempGauge :gpuTemperature="gpucore.temperature" class="flex-1"/>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">loading...</span>
  </div>
</template>

<style scoped>

</style>