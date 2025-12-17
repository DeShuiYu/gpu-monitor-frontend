<script setup lang="ts">

import {formatBytes, formatSeconds} from "../utils.ts";

interface Process {
  "pid": number,
  "cpu_usage": number,
  "memory": number,
  "virtual_memory": number,
  "runtime": number,
  "ppid": number,
  "status": string,
  "name": string,
}
const props = defineProps<{
  processes: Process[]
}>()
</script>

<template>
  <div class=" w-full h-[calc(100vh-10rem)] overflow-scroll">
    <table  class="table table-pin-rows ">
      <!-- head -->
      <thead>
      <tr>
        <th class="w-1 text-center"></th>
        <th class="text-center">Pid</th>
        <th class="text-center">PPid</th>
        <th class="text-center">CPU(%)</th>
        <th class="text-center">Mem</th>
        <th class="text-center">VMem</th>
        <th class="text-center">RunTime</th>
        <th class="text-center">Status</th>
        <th class="text-left">Command</th>
      </tr>
      </thead>
      <tbody v-if="props.processes.length>0">

      <tr v-for="(cprocess,index) in props.processes" class="hover:bg-base-200">
        <th class="w-1 text-center">{{index}}</th>
        <td class="text-center">{{cprocess.pid}}</td>
        <td class="text-center">{{cprocess.ppid}}</td>
        <td class="text-center">{{cprocess.cpu_usage.toFixed(2)}}</td>
        <td class="text-center">{{formatBytes(cprocess.memory)}}</td>
        <td class="text-center">{{formatBytes(cprocess.virtual_memory)}}</td>
        <td class="text-center">{{formatSeconds(cprocess.runtime)}}</td>
        <td class="text-center">{{cprocess.status}}</td>
        <td class="text-left">{{cprocess.name}}</td>
      </tr>

      </tbody>
      <tbody v-else>
        <tr>
          <td colspan="9" class="text-center"><span class="skeleton skeleton-text text-center w-full text-xl">loading...</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>