<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import MemPercentPie from "../components/MemPercentPie.vue";
import SwapPercentPie from "../components/SwapPercentPie.vue";

interface Swap{
  free_swap: number,
  used_swap: number,
  total_swap: number,
  swap_percent: number,
}

interface Mem {
  total_memory: number,
  available_memory: number,
  used_memory: number,
  free_memory: number,
  mem_percent: number,
  swap: Swap
}

const ws = ref<WebSocket | null>(null)
const mem = ref<Mem | null> (null)

onMounted(async ()=>{
  ws.value = new WebSocket(WS_URL)
  ws.value.onopen = ()=>{
    console.log('WebSocket连接已建立');
  };
  ws.value.onmessage = (event)=>{
    mem.value = JSON.parse(event.data).memory
  };
  ws.value.onclose = ()=>{
    console.log('WebSocket连接已关闭');
  };
  ws.value.onerror = (error)=>{
    console.error('WebSocket错误:', error);
  };
})

onUnmounted(async ()=>{
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})

</script>

<template>
  <div  v-if="mem" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">
      <MemPercentPie :mem="mem"/>
      <div class="divider"></div>
      <SwapPercentPie :swap="mem.swap"/>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">loading...</span>
  </div>
</template>

<style scoped>

</style>