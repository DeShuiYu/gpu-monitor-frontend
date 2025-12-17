<script setup lang="ts">
import GPUAllCoreUtilStackLine from "./GPUAllCoreUtilStackLine.vue";
import {ref, watch} from "vue";
import GPUAllCoreMemUtilStackLine from "./GPUAllCoreMemUtilStackLine.vue";
import GPUAllCoreTempStackLine from "./GPUAllCoreTempStackLine.vue";
import GPUAllCorePowerStackLine from "./GPUAllCorePowerStackLine.vue";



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

const maxPoints = 60;
const props = defineProps<{
  gpuAllCores: GPUCore[]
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
      util: [gpuCore.utilization_rates.gpu]
    }
  })
);

const gpuMemUtils = ref(
  props.gpuAllCores.map(gpuCore=>{
    return {
      name: gpuCore.name,
      busid: gpuCore.pci_info.bus_id,
      mutil: [gpuCore.memory_info.used / gpuCore.memory_info.total * 100.0]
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