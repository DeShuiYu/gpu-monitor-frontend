<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import ProcessTable from "../components/ProcessTable.vue";
import type {IProcess} from "../types/process.ts";


const ws = ref<WebSocket |null>(null)
const processes = ref<IProcess[] |null>(null)

onMounted(async ()=>{
  ws.value = new WebSocket(WS_URL)
  ws.value.onopen = ()=>{
    console.log('WebSocket open');
  };
  ws.value.onmessage = (event)=>{
    const data = JSON.parse(event.data);
    if (data.processes && Array.isArray(data.processes) && data.processes.length > 0) {
      processes.value = data.processes;
    }
  };
  ws.value.onclose = ()=>{
    console.log('WebSocket close');
  };
  ws.value.onerror = (error) => {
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
  <div  v-if="processes" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">
        <ProcessTable :processes="processes"/>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>