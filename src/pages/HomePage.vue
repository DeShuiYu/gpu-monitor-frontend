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

interface GPUCore {
  name: string;
  utilization_rates_gpu: number;
  utilization_rates_memory: number;
  temperature: number;
  bus_id: string;
}

interface GPU {
  cuda_version: string;
  driver_version: string;
  GPUCores: GPUCore[];
}

interface System {
  cpu_percent: number;
  mem_percent: number;
  swap_percent: number;
  disks_info: [{ space_usage: number, name: string }];
  host_name: string;
  long_os_version: string;
  kernel_long_version: string;
  uptime: number;
  gpu: GPU;
}

const ws = ref<WebSocket | null>(null);
const system = ref<System | null>(null);
onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onopen = () => {
    console.log('WebSocket连接已建立');
  };
  ws.value.onmessage = (event) => {
    const data = JSON.parse(event.data);
    system.value = {
      cpu_percent: data.cpu.total_cpu_usage,
      mem_percent: data.memory.mem_percent,
      swap_percent: data.memory.swap.swap_percent,
      disks_info: data.disk.map((item: any) => {
            return {space_usage: item.space_usage, name: item.name}
          }
      ),
      host_name: data.host_name,
      long_os_version: data.long_os_version,
      kernel_long_version: data.kernel_long_version,
      uptime: data.uptime,
      gpu: {
        cuda_version: data.gpu.cuda_version,
        driver_version: data.gpu.driver_version,
        GPUCores: data.gpu.gpus.map((item: any) => ({
          name: item.name,
          utilization_rates_gpu: item.utilization_rates.gpu,
          utilization_rates_memory: parseFloat(item.memory_info.used) / parseFloat(item.memory_info.total) * 100,
          temperature: item.temperature,
          bus_id: item.pci_info.bus_id
        }))
      }
    }
  };
  ws.value.onclose = () => {
    console.log('WebSocket连接已关闭');
  };
  ws.value.onerror = (error) => {
    console.error('WebSocket错误:', error);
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
        <HomeCpuPercentGauge :dataPercent="system?.cpu_percent || 0" title="CPU(%)"/>
      </div>

      <div class="grid sm:grid-cols-1 lg:grid-cols-2">
        <HomeMemPercentGauge :dataPercent="system?.mem_percent || 0" title="MEM(%)"/>
        <HomeMemPercentGauge :dataPercent="system?.swap_percent || 0" title="SWAP(%)"/>
      </div>
      <div class="divider"></div>
      <div
          class="grid lg:grid-cols-3 sm:grid-cols-1 ">
        <div v-for="(d,key) in system?.disks_info"
             :key="key"
             class="flex flex-col items-center justify-center"
        >
          <span class="text-sm"><strong>{{ d.name }}</strong></span>
          <HomeDiskPercentGauge
              :title="`Disk${key+1} Usage(%)`"
              :dataPercent="d.space_usage"/>
        </div>
      </div>
      <div class="divider"></div>
      <div class="flex flex-col w-full">
        <div v-for="(gpucore,key) in system.gpu.GPUCores"
             :key="key"
             class="flex flex-col w-full">
          <div class="flex flex-col items-center">
            <span class="text-sm"><strong>{{ gpucore.name }}</strong></span>
            <span class="text-sm">{{ gpucore.bus_id }}</span>
          </div>
          <!--          <HomeGpuPercentGauge-->
          <!--              :gpuUsage="gpucore.utilization_rates_gpu"-->
          <!--              :gpuMemUsage="gpucore.utilization_rates_memory"-->
          <!--          />-->
          <div class="flex sm:flex-col lg:flex-row items-center-safe justify-center-safe">
            <HomeGpuUtilGauge :gpuUsage="gpucore.utilization_rates_gpu"/>
            <HomeGpuMemUtilGauge :gpuMemUsage="gpucore.utilization_rates_memory"/>
            <HomeGpuTempGauge :gpuTemperature="gpucore.temperature"/>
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