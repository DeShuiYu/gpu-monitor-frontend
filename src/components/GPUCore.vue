<script setup lang="ts">
import {ref, watch} from "vue";
import GPUCoreGPUPercentAreaChart from "./GPUCoreGPUPercentAreaChart.vue";
import GPUCoreGPUMemPercentAreaChart from "./GPUCoreGPUMemPercentAreaChart.vue";
import GPUCoreGPUTemperaturesPercentAreaChart from "./GPUCoreGPUTemperaturesPercentAreaChart.vue";
import GPUCoreGPUPcieThroughputAreaChart from "./GPUCoreGPUPcieThroughputAreaChart.vue";
import GPUCoreGPUPowerUsageAreaChart from "./GPUCoreGPUPowerUsageAreaChart.vue";
import GPUCoreGPUProcessListTable from "./GPUCoreGPUProcessListTable.vue";
import type {IGpuCore} from "../types/gpu.ts";
import {formatBytes} from "../utils.ts";
import GPUCoreGPUBar1MemPercentAreaChart from "./GPUCoreGPUBar1MemPercentAreaChart.vue";


const props = defineProps<{
  gpuCore: IGpuCore,
  cudaVersion: number,
  driverVersion: string,
}>()
// 默认显示最近 60 个数据点（即最近 60 秒）
const maxPoints = 60;
const gpu_rates = ref<number[]>([0])
const gpu_mem_rates = ref<number[]>([0])
const gpu_bar1_mem_rates = ref<number[]>([0])
const gpu_temperatures = ref<number[]>([0])
const gpu_pcie_throughput_receives = ref<number[]>([0])
const gpu_pcie_throughput_sends = ref<number[]>([0])
const gpu_power_usages = ref<number[]>([0])
const time_labels = ref<string[]>([
  new Date().toLocaleTimeString("zh-cn", {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
]);


watch(() => props.gpuCore, () => {
  gpu_rates.value = [...gpu_rates.value, props.gpuCore.util];
  time_labels.value = [...time_labels.value, new Date().toLocaleTimeString("zh-cn", {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })];
  gpu_mem_rates.value = [...gpu_mem_rates.value, props.gpuCore.mutil];
  gpu_bar1_mem_rates.value = [...gpu_bar1_mem_rates.value, props.gpuCore.bar1_memory_info.used / props.gpuCore.bar1_memory_info.total * 100.0];
  gpu_temperatures.value = [...gpu_temperatures.value, props.gpuCore.temperature];
  gpu_pcie_throughput_receives.value = [...gpu_pcie_throughput_receives.value, props.gpuCore.pcie_throughput_receive];
  gpu_pcie_throughput_sends.value = [...gpu_pcie_throughput_sends.value, props.gpuCore.pcie_throughput_send];
  gpu_power_usages.value = [...gpu_power_usages.value, props.gpuCore.power_usage];


  if (gpu_rates.value.length > maxPoints) {
    gpu_rates.value.shift()
  }
  if (time_labels.value.length > maxPoints) {
    time_labels.value.shift()
  }
  if (gpu_mem_rates.value.length > maxPoints) {
    gpu_mem_rates.value.shift()
  }
  if (gpu_bar1_mem_rates.value.length > maxPoints){
    gpu_bar1_mem_rates.value.shift()
  }

  if (gpu_temperatures.value.length > maxPoints) {
    gpu_temperatures.value.shift()
  }
  if (gpu_pcie_throughput_receives.value.length > maxPoints) {
    gpu_pcie_throughput_receives.value.shift()
  }
  if (gpu_pcie_throughput_sends.value.length > maxPoints) {
    gpu_pcie_throughput_sends.value.shift()
  }
  if (gpu_power_usages.value.length > maxPoints) {
    gpu_power_usages.value.shift()
  }

}, {immediate: true})


</script>

<template>
  <div class="flex flex-col items-center">
    <div class="card  bg-base-100  p-1 w-full">
      <div class="grid sm:grid-cols-1 lg:grid-cols-3 items-center justify-between ">
        <div class="flex flex-col justify-self-start-safe">
          <span class="text-sm"><strong>Busid:</strong>{{ gpuCore.pci_info.bus_id }}</span>
          <span class="text-sm"><strong>Name:</strong>{{ gpuCore.name }}</span>
        </div>
        <div class="flex flex-col justify-self-center-safe">
          <span class="text-sm"><strong>Cuda:</strong>{{ cudaVersion }}</span>
          <span class="text-sm"><strong>Driver:</strong>{{ driverVersion }}</span>
        </div>
        <div class="flex flex-col justify-self-end-safe">
          <span class="text-sm"><strong>Brand:</strong>{{ gpuCore.brand }}</span>
          <span class="text-sm"><strong>Architecture:</strong>{{ gpuCore.architecture }}</span>
        </div>
      </div>
    </div>
    <GPUCoreGPUPercentAreaChart :GPUUsages="gpu_rates" :timeLabels="time_labels"/>
    <div class="divider"></div>
    <div class="card  bg-base-100  p-1 w-full">
        <div class="flex sm:flex-col lg:flex-row justify-between">
          <span class="text-sm"><strong>GMemFree:</strong>{{ formatBytes(gpuCore.memory_info.free) }}</span>
          <span class="text-sm"><strong>GMemUsed:</strong>{{ formatBytes(gpuCore.memory_info.used )}}</span>
          <span class="text-sm"><strong>GMemReserved:</strong>{{ formatBytes(gpuCore.memory_info.reserved )}}</span>
          <span class="text-sm"><strong>GMemTotal:</strong>{{ formatBytes(gpuCore.memory_info.total)}}</span>
        </div>
    </div>
    <GPUCoreGPUMemPercentAreaChart :GPUMemUsages="gpu_mem_rates" :timeLabels="time_labels"/>


    <div class="divider"></div>
    <div class="card  bg-base-100  p-1 w-full">
      <div class="flex sm:flex-col lg:flex-row justify-between">
        <span class="text-sm"><strong>GBar1MemFree:</strong>{{ formatBytes(gpuCore.bar1_memory_info.free) }}</span>
        <span class="text-sm"><strong>GBar1MemUsed:</strong>{{ formatBytes(gpuCore.bar1_memory_info.used )}}</span>
        <span class="text-sm"><strong>GBar1MemTotal:</strong>{{ formatBytes(gpuCore.bar1_memory_info.total)}}</span>
      </div>
    </div>
    <GPUCoreGPUBar1MemPercentAreaChart :GPUBar1MemUsages="gpu_bar1_mem_rates" :time-labels="time_labels" />
    <div class="divider"></div>
    <GPUCoreGPUTemperaturesPercentAreaChart :GPUTemperatures="gpu_temperatures" :timeLabels="time_labels"/>
    <div class="divider"></div>
    <div class="card w-full p-1 grid sm:grid-cols-1 lg:grid-cols-4 ">
      <div class="flex flex-col justify-self-start">
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the current PCIe link generation."
        >
          <span class="text-sm"><strong>Current Pcie Link Gen:</strong>{{ gpuCore.current_pcie_link_gen }}</span>
        </div>
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the current PCIe link width."
        >
          <span class="text-sm"><strong>Current Pcie Link Width:</strong>{{ gpuCore.current_pcie_link_width }}</span>
        </div>
      </div>
      <div class="flex flex-col justify-self-center-safe">
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the max PCIe link generation possible with this Device and system."
        >
          <span class="text-sm"><strong>Max Pcie Link Gen:</strong>{{ gpuCore.max_pcie_link_gen }}</span>
        </div>
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the maximum PCIe link width possible with this Device and system."
        >
          <span class="text-sm"><strong>Max Pcie Link Width:</strong>{{ gpuCore.max_pcie_link_width }}</span>
        </div>
      </div>
      <div class="flex flex-col justify-self-center-safe">
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the current PCIe link speed for this Device."
        >
          <span class="text-sm"><strong>Pcie Link Speed:</strong>{{ gpuCore.pcie_link_speed }}MT/s</span>
        </div>
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the max PCIe link speed for this Device."
        >
          <span class="text-sm"><strong>Max Pcie Link Speed:</strong>{{ gpuCore.max_pcie_link_speed }}MT/s</span>
        </div>
      </div>
      <div class="flex flex-col justify-self-end-safe">
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the PCIe replay counter."
        >
          <span class="text-sm"><strong>Pcie Replay Counter:</strong>{{ gpuCore.pcie_replay_counter }}</span>
        </div>
      </div>
    </div>

    <GPUCoreGPUPcieThroughputAreaChart :GPUPcieThroughputReceives="gpu_pcie_throughput_receives"
                                       :GPUPcieThroughputSends="gpu_pcie_throughput_sends" :timeLabels="time_labels"/>

    <div class="divider"></div>
    <div class="card w-full p-1 grid sm:grid-cols-1 lg:grid-cols-3">
      <div class="flex flex-col justify-self-start-safe">
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the power source of this Device.(AC power or Battery power)"
        >
          <span class="text-sm"><strong>Power Source:</strong>{{ gpuCore.power_source }}</span>
        </div>
        <div class="tooltip tooltip-success tooltip-top"
             data-tip="Gets the current performance state for this Device. 0 == max, 15 == min.">
          <span class="text-sm"><strong>Performance State:</strong>{{ gpuCore.performance_state }}</span>
        </div>
      </div>
      <div class="flex flex-col justify-self-center-safe">
        <div
            class="tooltip tooltip-success tooltip-top"
            data-tip="Gets the power management limit associated with this Device."
        >
          <span class="text-sm"><strong>Power Limit(mW):</strong>{{ gpuCore.power_management_limit }}</span>
        </div>
        <div
            class="tooltip tooltip-success tooltip-top"
            data-tip="Gets the default power management limit for this Device, in milliwatts."
        >
          <span class="text-sm"><strong>Power Default Limit(mW):</strong>{{
              gpuCore.power_management_limit_default
            }}</span>
        </div>
      </div>
      <div class="flex flex-col justify-self-end-safe">
        <div
            class="tooltip tooltip-success tooltip-top"
            data-tip="Gets information about possible power management limit values for this Device, in milliwatts.(max)"
        >
        <span
            class="text-sm"><strong>Power Min Limit(mW):</strong>{{
            gpuCore.power_management_limit_constraints.min_limit
          }}</span>
        </div>
        <div
            class="tooltip tooltip-success tooltip-top"
            data-tip="Gets information about possible power management limit values for this Device, in milliwatts.(min)"
        >
        <span
            class="text-sm"><strong>Power Max Limit(mW):</strong>{{
            gpuCore.power_management_limit_constraints.max_limit
          }}</span>
        </div>
      </div>
    </div>
    <GPUCoreGPUPowerUsageAreaChart :GPUPowerUsages="gpu_power_usages" :time-labels="time_labels"/>
    <div class="divider"></div>
    <GPUCoreGPUProcessListTable :GPUProcesses="props.gpuCore.processes" :GPUTotalMem="props.gpuCore.memory_info.total"/>
  </div>
</template>

<style scoped>

</style>