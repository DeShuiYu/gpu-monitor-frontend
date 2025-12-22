<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import MemPercentPie from "../components/MemPercentPie.vue";
import SwapPercentPie from "../components/SwapPercentPie.vue";
import type {IMemory} from "../types/memory.ts";
import type {ISwap} from "../types/swap.ts";



const ws = ref<WebSocket | null>(null)
const mem = ref<IMemory | null> (null)
const swap = ref<ISwap | null> (null)

onMounted(async ()=>{
  ws.value = new WebSocket(WS_URL)
  ws.value.onopen = ()=>{
    console.log('WebSocket open');
  };
  ws.value.onmessage = (event)=>{
    const data = JSON.parse(event.data);
    if(data.memory && typeof data.memory === 'object'){
      mem.value = data.memory;
    }
    if(data.swap && typeof data.swap === 'object'){
      swap.value = data.swap;
    }
  };
  ws.value.onclose = ()=>{
    console.log('WebSocket close');
  };
  ws.value.onerror = (error)=>{
    console.error('WebSocket error:', error);
  };
})

onUnmounted(async ()=>{
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})

</script>

<template>
<!--  <div  class="flex flex-col w-full h-full gap-3">-->
    <div v-if="mem" class="card card-border bg-base-100 shadow-sm p-1 gap-3 flex flex-col w-full">
      <MemPercentPie :mem="mem" />
      <div v-if="swap" class="divider"></div>
      <SwapPercentPie  v-if="swap" :swap="swap"/>
    </div>
<!--  </div>-->
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>