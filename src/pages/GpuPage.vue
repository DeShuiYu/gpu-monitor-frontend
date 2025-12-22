<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import GPUCore from "../components/GPUCore.vue";
import GPUAllCore from "../components/GPUAllCore.vue";
import type {IGpu} from "../types/gpu.ts";


const isLoading = ref(true);
const ws = ref<WebSocket | null>(null);
const gpu = ref<IGpu | null>(null);

onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if(data.gpu && typeof data.gpu === 'object'){
      gpu.value = data.gpu;
    }
    isLoading.value = false;
  };
  ws.value.onclose = () => {
    console.log('WebSocket close');
  };
  ws.value.onerror = (error) => {
    console.error('WebSocket error:', error);
  };
  ws.value.onopen = () => {
    console.log('WebSocket open');
  };
})

onUnmounted(async () => {
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})

</script>
<template>
  <div v-if="!isLoading">
    <div v-if="gpu" class="tabs tabs-lift">
      <input type="radio" name="GPU_TAB" class="tab" aria-label="All" :checked="true"/>
      <div class="tab-content bg-base-100 border-base-300 p-6">
        <GPUAllCore :gpuAllCores="gpu.gpus"/>
      </div>
      <template v-for="(gcore,key) in gpu?.gpus" :key="key">
        <input type="radio" name="GPU_TAB" class="tab" :aria-label="`GPU ${key+1}`"/>
        <div class="tab-content bg-base-100 border-base-300 p-6">
          <GPUCore :gpuCore="gcore" :cuda-version="gpu.cuda_version" :driver-version="gpu.driver_version"/>
        </div>
      </template>
    </div>
    <div v-else class="w-full flex items-center">
      <span class="skeleton skeleton-text text-center w-full text-xl">No GPU Devices Found On The Current System</span>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>