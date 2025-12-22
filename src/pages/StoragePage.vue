<script setup lang="ts">
import {onMounted, onUnmounted, ref} from "vue";
import {formatBytes} from "../utils.ts";
import {WS_URL} from "../constant.ts";
import type {IDisk} from "../types/disk.ts";




const ws = ref<WebSocket | null>(null);
const disks = ref<IDisk[] | null>(null)

onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onopen = () => {
    console.log('WebSocket open');
  };

  ws.value.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if(data.disk && Array.isArray(data.disk) && data.disk.length > 0){
      disks.value = data.disk;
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
  <div v-if="disks" class="card lg:card-side bg-base-100 shadow-sm rounded-box overflow-x-scroll">
    <table  class="table">
      <thead>
      <tr>
        <th></th>
        <th>Mount Point</th>
        <th class="text-center">Kind</th>
        <th class="text-center">File System</th>
        <th>Space Usage</th>
        <th>Available Space</th>
        <th>Total Space</th>
      </tr>
      </thead>
      <tbody >
      <tr
          v-for="(disk,index) in disks"
          :key="index"
      >
        <th>{{ index }}</th>
        <td class="flex lg:w-60 sm:w-10">
          <span class="overflow-x-scroll max-w-[200px]">{{ disk.mount_point}}</span>
        </td>
        <td class="text-center">{{ disk.kind }}</td>
        <td class="text-center">{{ disk.file_system }}</td>
        <td v-if="disk.space_usage>=90" class="flex flex-col items-center">
          <progress class="progress progress-error lg:w-20 sm:w-10" :value="disk.space_usage" max="100"></progress>
          {{ disk.space_usage.toFixed(2) }}%
        </td>
        <td v-else-if="disk.space_usage>=80" class="flex flex-col items-center">
          <progress class="progress progress-warning lg:w-20 sm:w-10" :value="disk.space_usage" max="100"></progress>
          {{ disk.space_usage.toFixed(2) }}%
        </td>
        <td v-else class="flex flex-col items-center">
          <progress class="progress progress-success lg:w-20 sm:w-10" :value="disk.space_usage" max="100"></progress>
          {{ disk.space_usage.toFixed(2) }}%
        </td>
        <td>{{ formatBytes(disk.available_space) }}</td>
        <td>{{ formatBytes(disk.total_space) }}</td>
      </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>