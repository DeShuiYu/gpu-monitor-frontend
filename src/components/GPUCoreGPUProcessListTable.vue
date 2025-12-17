<script setup lang="ts">
import {ref, watch} from "vue";
import {formatBytes} from "../utils.ts";

interface GProcess {
  pid: number,
  used_gpu_memory: {"Used":number}
  gpu_instance_id: number,
  compute_instance_id: number,
}

const props = defineProps<{
  GPUProcesses: GProcess[]
  GPUTotalMem:number,
  GPUUtil:number,
}>()

const gProcesses = ref<GProcess[] >([])


watch(() =>props.GPUProcesses, () => {
  gProcesses.value = props.GPUProcesses.map((item) => {
    return {
      pid: item.pid,
      used_gpu_memory: {
        "Used":item.used_gpu_memory.Used
      },
      gpu_instance_id: item.gpu_instance_id,
      compute_instance_id: item.compute_instance_id
    }
  })
})

</script>

<template>
  <table class="table">
    <thead>
    <tr>
      <th class="w-1 max-w-1"></th>
      <th class="text-left">Pid</th>
      <th class="text-center">GMem</th>
      <th class="text-center">GTMem</th>
      <th class="text-center">GInsId</th>
      <th class="text-center">GCInsId</th>
    </tr>
    </thead>
    <tbody v-if="gProcesses.length >0">
    <!-- row 1 -->
    <tr
        v-for="(gprocess,index) in gProcesses"
        :key="index"
    >
      <th class="w-1 max-w-1 text-center">{{index}}</th>
      <td class="text-left">{{gprocess.pid}}</td>
      <td class="text-center">{{formatBytes(gprocess.used_gpu_memory.Used)}}</td>
      <td class="text-center">{{formatBytes(props.GPUTotalMem)}}</td>
      <td class="text-center">{{gprocess.gpu_instance_id}}</td>
      <td class="text-center">{{gprocess.compute_instance_id}}</td>
    </tr>
    </tbody>
    <tbody v-else>
    <tr>
      <th colspan="6" class="text-center">No Gpu Processes</th>
    </tr>
    </tbody>
  </table>
</template>

<style scoped>

</style>