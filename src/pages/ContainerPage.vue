<script setup lang="ts">


import {onMounted, onUnmounted, ref} from "vue";
import type {IDocker} from "../types/IDocker.ts";
import {WS_URL} from "../constant.ts";


const isLoading = ref(true);
const ws = ref<WebSocket | null>(null);
const docker = ref<IDocker | null>(null);

onMounted(async () => {
  ws.value = new WebSocket(WS_URL);
  ws.value.onopen = () => {
    console.log('WebSocket open');
  };
  ws.value.onmessage = (event) => {
    const data = JSON.parse(event.data);
    docker.value = data.docker;
    isLoading.value = false;
  };
  ws.value.onclose = () => {
    console.log('WebSocket close');
  };
  ws.value.onerror = (error) => {
    console.error("WebSocket error:", error);
  };
})

onUnmounted(async () => {
  if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
    ws.value.close();
  }
})

</script>

<template>
  <div v-if="!isLoading" >
        islo
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">loading...</span>
  </div>
</template>

<style scoped>

</style>