<script setup lang="ts">
import GPUAllCoreUtilStackLine from "./GPUAllCoreUtilStackLine.vue";
import {ref, watch} from "vue";
import GPUAllCoreMemUtilStackLine from "./GPUAllCoreMemUtilStackLine.vue";
import GPUAllCoreTempStackLine from "./GPUAllCoreTempStackLine.vue";
import GPUAllCorePowerStackLine from "./GPUAllCorePowerStackLine.vue";
import type {IGpuCore} from "../types/gpu.ts";

const maxPoints = 60;
const props = defineProps<{
  gpuAllCores: IGpuCore[]
}>();

const time_labels = ref<string[]>([
  new Date().toLocaleTimeString("zh-cn", {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
]);
const gpuUtils = ref(
  props.gpuAllCores.map(gpuCore=>{
    return {
      name: gpuCore.name,
      busid: gpuCore.pci_info.bus_id,
      util: [gpuCore.util]
    }
  })
);

const gpuMemUtils = ref(
  props.gpuAllCores.map(gpuCore=>{
    return {
      name: gpuCore.name,
      busid: gpuCore.pci_info.bus_id,
      mutil: [gpuCore.mutil]
    }
  })
);
const gpuTemperatures = ref(
  props.gpuAllCores.map(gpuCore=>{
    return {
      name: gpuCore.name,
      busid: gpuCore.pci_info.bus_id,
      temp: [gpuCore.temperature]
    }
  })
);

const gpuPowers = ref(
  props.gpuAllCores.map(gpuCore=>{
    return {
      name: gpuCore.name,
      busid: gpuCore.pci_info.bus_id,
      power: [gpuCore.power_usage]
    }
  })
);

watch(() => props.gpuAllCores, () => {
  time_labels.value = [...time_labels.value, new Date().toLocaleTimeString("zh-cn", {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })];
  gpuUtils.value = gpuUtils.value.map((item, key) => {
    const ccore = props.gpuAllCores[key];
    if (!ccore) return item;

    if (item.busid === ccore.pci_info.bus_id) {
      const newUtil = [...item.util, ccore.utilization_rates.gpu];
      // 控制最大点数
      if (newUtil.length > maxPoints) {
        newUtil.shift();
      }

      return {
        ...item,
        util: newUtil
      };
    }

    return item;
  });


  gpuMemUtils.value = gpuMemUtils.value.map((item, key) => {
    const ccore = props.gpuAllCores[key];
    if (!ccore) return item;

    if (item.busid === ccore.pci_info.bus_id) {
      const newMUtil = [...item.mutil, ccore.memory_info.used / ccore.memory_info.total * 100.0];
      // 控制最大点数
      if (newMUtil.length > maxPoints) {
        newMUtil.shift();
      }

      return {
        ...item,
        mutil: newMUtil
      };
    }

    return item;
  });

  gpuTemperatures.value = gpuTemperatures.value.map((item, key) => {
    const ccore = props.gpuAllCores[key];
    if (!ccore) return item;
    if (item.busid === ccore.pci_info.bus_id) {
      const newTemp = [...item.temp, ccore.temperature];
      // 控制最大点数
      if (newTemp.length > maxPoints) {
        newTemp.shift();
      }

      return {
        ...item,
        temp: newTemp
      };
    }
    return item;
  });

  gpuPowers.value = gpuPowers.value.map((item, key) => {
    const ccore = props.gpuAllCores[key];
    if (!ccore) return item;
    if (item.busid === ccore.pci_info.bus_id) {
      const newPower = [...item.power, ccore.power_usage];
      // 控制最大点数
      if (newPower.length > maxPoints) {
        newPower.shift();
      }

      return {
        ...item,
        power: newPower
      };
    }
    return item;
  });


  if (time_labels.value.length > maxPoints){
    time_labels.value.shift();
  }
})




</script>

<template>
  <div class="flex flex-col items-center">
    <GPUAllCoreUtilStackLine :timeLabels="time_labels" :gpuUtils="gpuUtils"/>
    <div class="divider"></div>
    <GPUAllCoreMemUtilStackLine :timeLabels="time_labels" :gpuMemUtils="gpuMemUtils" />
    <div class="divider"></div>
    <GPUAllCoreTempStackLine :timeLabels="time_labels" :gpuTemperatures="gpuTemperatures" />
    <div class="divider"></div>
    <GPUAllCorePowerStackLine :timeLabels="time_labels" :gpuPowers="gpuPowers" />
  </div>
</template>

<style scoped>

</style>