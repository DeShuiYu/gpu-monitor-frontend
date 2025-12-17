<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import {WS_URL} from "../constant.ts";
import ProcessTable from "../components/ProcessTable.vue";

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

const ws = ref<WebSocket |null>(null)
const processes = ref<Process[]>([])

onMounted(async ()=>{
  ws.value = new WebSocket(WS_URL)
  ws.value.onopen = ()=>{
    console.log('WebSocket连接已建立');
  };
  ws.value.onmessage = (event)=>{
    const data = JSON.parse(event.data);
    processes.value = data.processes;
  };
  ws.value.onclose = ()=>{
    console.log('WebSocket连接已关闭');
  };
  ws.value.onerror = (error) => {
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
  <div  v-if="processes" class="flex flex-col w-full h-full gap-3">
    <div class="card card-border bg-base-100 shadow-sm p-1 gap-3">
        <ProcessTable :processes="processes"/>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">loading...</span>
  </div>
</template>

<style scoped>

</style>