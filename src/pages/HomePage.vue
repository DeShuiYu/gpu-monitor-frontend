<script setup lang="ts">


import {onMounted, onUnmounted, ref} from "vue";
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
    try {
      const data = JSON.parse(event.data);
      if (data && typeof data === 'object') {
        if (system.value === null) {
          // 首次接收，直接赋值
          system.value = data;
        } else {
          // 顶层浅合并（覆盖 host_name、uptime、kernel 等简单字段）
          Object.assign(system.value, data);

          // 处理 memory 对象（深层合并）
          if (data.memory && typeof data.memory === 'object') {
            // Object.assign(system.value.memory, data.memory);
            if(system.value.memory){
              Object.assign(system.value.memory, data.memory);
            }else{
              system.value.memory = data.memory;
            }
          }

          // 处理 swap 对象（深层合并）
          if (data.swap && typeof data.swap === 'object') {
            // Object.assign(system.value.swap,data.swap);
            if (system.value.swap) {
              Object.assign(system.value.swap, data.swap);
            } else {
              system.value.swap = data.swap;
            }
          }

          // 处理 cpu 对象（如果有嵌套字段需要保留引用）
          if (data.cpu && typeof data.cpu === 'object') {
            // Object.assign(system.value.cpu, data.cpu);
            if(system.value.cpu){
              Object.assign(system.value.cpu, data.cpu);
            }else{
              system.value.cpu = data.cpu;
            }
          }

          // 处理 disk 数组（保持数组引用不变，用 splice 替换内容）
          if (data.disk && Array.isArray(data.disk)) {
            // 如果原本没有 disk，先初始化
            if (!Array.isArray(system.value.disk)) {
              system.value.disk = [];
            }
            system.value.disk.splice(0, system.value.disk.length, ...data.disk);
          }

          // 处理 gpu（包括 gpu.gpus 数组）
          if (data.gpu && typeof data.gpu === 'object') {
            // 初始化 system.value.gpu（如果为空）
            if (!system.value.gpu) {
              system.value.gpu = {
                cuda_version: data.gpu.cuda_version ?? 0,
                driver_version: data.gpu.driver_version ?? '',
                gpus: []
              };
            } else {
              // 合并顶层字段
              Object.assign(system.value.gpu, data.gpu);
            }

            // 安全更新 gpus 数组
            if (Array.isArray(data.gpu.gpus)) {
              if (!Array.isArray(system.value.gpu.gpus)) {
                system.value.gpu.gpus = [];
              }
              system.value.gpu.gpus.splice(0, system.value.gpu.gpus.length, ...data.gpu.gpus);
            }
          }
        }
      }
    } catch (e) {
      console.error('WebSocket message parse error:', e);
    }
  };
  ws.value.onclose = () => {
    console.log('WebSocket close');
  };
  ws.value.onerror = (error) => {
    console.error('WebSocket error:', error);
  }
})

onUnmounted(async ()=>{
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})


</script>

<template>
  <div v-if="system" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-3">
      <div class="flex flex-row items-center justify-between">
        <span class="text-sm"><strong>Host:</strong>{{ system?.host_name }}</span>
        <span class="text-sm"><strong>Os:</strong>{{ system?.long_os_version }}</span>
        <span class="text-sm"><strong>Kernel:</strong>{{ system?.kernel_long_version }}</span>
        <span class="text-sm"><strong>Uptime:</strong>{{ formatSeconds(system?.uptime || 0) }}</span>
      </div>
    </div>
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">

      <div class="w-full">
        <HomeCpuPercentGauge :dataPercent="system?.cpu.total_cpu_usage || 0" title="CPU(%)"/>
      </div>

      <div class="grid sm:grid-cols-1 lg:grid-cols-2">
        <HomeMemPercentGauge :dataPercent="system?.memory.mem_percent || 0" title="MEM(%)"/>
        <HomeMemPercentGauge :dataPercent="system?.swap?.swap_percent || 0" title="SWAP(%)"/>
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
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>