<script setup lang="ts">


import {onMounted, onUnmounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import GPUCore from "../components/GPUCore.vue";
import GPUAllCore from "../components/GPUAllCore.vue";

interface GPUCore {
  "architecture": string,
  "bar1_memory_info": {
    "free": number,
    "total": number,
    "used": number
  },
  "brand": string,
  "current_pcie_link_gen": number,
  "current_pcie_link_width": number,
  "fan_speed": number[],
  "index": number,
  "max_pcie_link_gen": number,
  "max_pcie_link_width": number,
  "memory_info": {
    "free": number,
    "reserved": number,
    "total": number,
    "used": number,
    "version": number
  },
  "name": string,
  "pci_info": {
    "bus": number,
    "bus_id": number,
    "device": number,
    "domain": number,
    "pci_device_id": number,
    "pci_sub_system_id": number
  },
  "pcie_link_speed": number,
  "pcie_replay_counter": number,
  "pcie_throughput_receive": number,
  "pcie_throughput_send": number,
  "performance_state": string,
  "power_management_limit": number,
  "power_management_limit_constraints": {
    "max_limit": number,
    "min_limit": number
  },
  "power_management_limit_default": number,
  "power_source": string,
  "power_usage": number,
  "processes": any[],
  "temperature": number,
  "utilization_rates": {
    "gpu": number,
    "memory": number
  },
  "uuid": number
}

interface GPU {
  cuda_version: string,
  driver_version: string,
  GPUCores: GPUCore[],
}

const ws = ref<WebSocket | null>(null);
const gpus = ref<GPU | null>(null);

onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onmessage = (event) => {
    const data = JSON.parse(event.data);
    //todo
    gpus.value = {
      cuda_version: data.gpu.cuda_version.toString(),
      driver_version: data.gpu.driver_version,
      GPUCores: data.gpu.gpus.map((item: any) => ({
        "architecture": item.architecture,
        "bar1_memory_info": {
          "free": item.bar1_memory_info.free,
          "total": item.bar1_memory_info.total,
          "used": item.bar1_memory_info.used
        },
        "brand": item.brand,
        "current_pcie_link_gen": item.current_pcie_link_gen,
        "current_pcie_link_width": item.current_pcie_link_width,
        "fan_speed": item.fan_speed,
        "index": item.index,
        "max_pcie_link_gen": item.max_pcie_link_gen,
        "max_pcie_link_width": item.max_pcie_link_width,
        "memory_info": {
          "free": item.memory_info.free,
          "reserved": item.memory_info.reserved,
          "total": item.memory_info.total,
          "used": item.memory_info.used,
          "version": item.memory_info.version,
        },
        "name": item.name,
        "pci_info": {
          "bus": item.pci_info.bus,
          "bus_id": item.pci_info.bus_id,
          "device": item.pci_info.device,
          "domain": item.pci_info.domain,
          "pci_device_id": item.pci_info.pci_device_id,
          "pci_sub_system_id": item.pci_info.pci_sub_system_id
        },
        "pcie_link_speed": item.pcie_link_speed,
        "pcie_replay_counter": item.pcie_replay_counter,
        "pcie_throughput_receive": item.pcie_throughput_receive,
        "pcie_throughput_send": item.pcie_throughput_send,
        "performance_state": item.performance_state,
        "power_management_limit": item.power_management_limit,
        "power_management_limit_constraints": {
          "max_limit": item.power_management_limit_constraints.max_limit,
          "min_limit": item.power_management_limit_constraints.min_limit
        },
        "power_management_limit_default": item.power_management_limit_default,
        "power_source": item.power_source,
        "power_usage": item.power_usage,
        "processes": item.processes,
        "temperature": item.temperature,
        "utilization_rates": {
          "gpu": item.utilization_rates.gpu,
          "memory": item.utilization_rates.memory
        },
        "uuid": item.uuid,
      }))
    }
  };
  ws.value.onclose = () => {
    console.log('WebSocket连接已关闭');
  };
  ws.value.onerror = (error) => {
    console.error('WebSocket错误:', error);
  };
  ws.value.onopen = () => {
    console.log('WebSocket连接已建立');
  };
})

onUnmounted(async () => {
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})

</script>
<template>
  <div v-if="gpus" class="tabs tabs-lift">
    <input type="radio" name="GPU_TAB" class="tab" aria-label="All"  :checked="true"/>
    <div class="tab-content bg-base-100 border-base-300 p-6">
      <GPUAllCore :gpuAllCores="gpus.GPUCores"/>
    </div>
    <template v-for="(gcore,key) in gpus?.GPUCores" :key="key">
      <input type="radio" name="GPU_TAB" class="tab" :aria-label="`GPU ${key+1}`" />
      <div class="tab-content bg-base-100 border-base-300 p-6">
        <GPUCore :gpuCore="gcore" :cuda-version="gpus.cuda_version"  :driver-version="gpus.driver_version"/>
      </div>
    </template>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">loading...</span>
  </div>
</template>

<style scoped>

</style>