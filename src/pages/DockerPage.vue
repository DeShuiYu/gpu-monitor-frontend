<script setup lang="ts">


import { onMounted,  ref} from "vue";
import type {IDocker} from "../types/docker.ts";
import DockerImages from "../components/DockerImages.vue";
import DockerContainers from "../components/DockerContainers.vue";
import {getDockerEntryInfo} from "../api/docker.ts";


const isLoading = ref(true);
// const ws = ref<WebSocket | null>(null);
const docker = ref<IDocker | null>(null);


onMounted(async () => {
  try {
    const data = await getDockerEntryInfo();
    if (data){
      docker.value = data;
      isLoading.value = false;
    }else {
      console.error('data is none');
    }
  }catch ( e){
    console.error('Failed to get docker entry info:', e);
  }
})

// onMounted(async () => {
//   ws.value = new WebSocket(WS_URL);
//   ws.value.onopen = () => {
//     console.log('WebSocket open');
//   };
//   ws.value.onmessage = (event) => {
//     const data = JSON.parse(event.data);
//     if(data.docker && typeof data.docker === 'object'){
//       docker.value = data.docker;
//     }
//     isLoading.value = false;
//   };
//   ws.value.onclose = () => {
//     console.log('WebSocket close');
//   };
//   ws.value.onerror = (error) => {
//     console.error("WebSocket error:", error);
//   };
// })
//
// onUnmounted(async () => {
//   if (ws.value && ws.value.readyState !== WebSocket.CLOSED) {
//     ws.value.close();
//   }
// })

</script>

<template>
  <div v-if="!isLoading">
    <div
        v-if="docker"
        class="flex flex-col w-full h-full gap-3"
    >
      <div class="card card-border bg-base-100 shadow-sm p-1">
        <div class="flex flex-col items-center justify-between px-3">
          <div class="flex flex-row justify-between w-full">
            <span class="text-sm "><strong>Os/Arch:</strong>{{ docker.versions.os }}/{{ docker.versions.arch }}</span>
            <span class="text-sm">{{ docker.versions.go_version }}<strong>:Go Version</strong></span>
          </div>
          <div class="flex flex-row justify-between w-full">
            <span class="text-sm"><strong>Api Version:</strong>{{ docker.versions.api_version }}</span>
            <span class="text-sm">{{ docker.versions.min_api_version }}<strong>:Min Api Version</strong></span>
          </div>
          <!--          <div class="flex flex-row justify-between w-full">-->
          <!--            <span class="text-sm"><strong>Git Commit:</strong>{{ docker.versions.git_commit }}</span>-->
          <!--            <span class="text-sm">{{ docker.versions.build_time }}<strong>:Build Time</strong></span>-->
          <!--          </div>-->
          <div class="flex flex-row justify-between w-full">
            <span class="text-sm"><strong>Engine Version:</strong>{{ docker.versions.version }}</span>
            <span class="text-sm">{{ docker.versions.system_version_platform }}<strong>:System Version Platform</strong></span>
          </div>
        </div>
      </div>
      <div class="card card-border bg-base-100 shadow-sm p-3">
        <div class="flex flex-row justify-between">
          <span class="text-md"><strong>Docker Image</strong></span>
<!--          <span class="text-sm"><strong>Space:</strong>-->
<!--          {{ formatBytes(docker.images.reduce((total, item) => total + (item.size || 0), 0)) }}-->
<!--        </span>-->
          <span class="text-sm"><strong>Tags Count:</strong>
          {{ new Set(docker.images.flatMap(item => item.repo_tags || [])).size }}
        </span>

        </div>
      </div>
      <div class="card card-border bg-base-100 shadow-sm p-1">
        <DockerImages :images="docker.images"/>
      </div>
      <div class="card card-border bg-base-100 shadow-sm p-3">
        <div class="flex flex-row justify-between">
          <span class="text-md"><strong>Docker Container</strong></span>
<!--          <span class="text-sm"><strong>Space:</strong>-->
<!--          {{-->
<!--              docker?.containers && docker.containers.length > 0 && docker.containers[0]?.size_root_fs-->
<!--                  ? formatBytes(docker.containers.reduce((total, item) => total + (item.size_root_fs || 0), 0))-->
<!--                  : '-1'-->
<!--            }}-->
<!--        </span>-->
          <span class="text-sm"><strong>Container Count:</strong>{{docker.containers.length}}
        </span>

        </div>
      </div>
      <div class="card card-border bg-base-100 shadow-sm p-1">
          <DockerContainers :containers="docker.containers"/>
      </div>
    </div>
    <div v-else class="w-full flex items-center">
      <span class="skeleton skeleton-text text-center w-full text-xl">No Docker Found On The Current System</span>
    </div>
  </div>
  <div v-else class="w-full flex items-center">
    <span class="skeleton skeleton-text text-center w-full text-xl">Loading...</span>
  </div>
</template>

<style scoped>

</style>