<script setup lang="ts">
import { Activity } from 'lucide-vue-next';
import { House,Cpu,MemoryStick,HardDrive ,Zap,Gpu,Container} from 'lucide-vue-next';
</script>

<template>
  <div class="navbar bg-base-100 shadow-sm rounded-box">
    <div class="navbar-start">
      <span class="flex flex-row sm:text-sm lg:text-md gap-1"><Activity /> Real-Time Monitoring</span>
    </div>
    <div class="navbar-center hidden lg:flex">
      <ul
          tabindex="-1"
          class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3  p-2 shadow flex flex-row ">
        <li ><RouterLink to="/"><House :size="12"/>HOME</RouterLink></li>
        <li ><RouterLink to="/cpu"><Cpu :size="12"/>CPU</RouterLink></li>
        <li ><RouterLink to="/mem"><MemoryStick :size="12"/>MEM</RouterLink></li>
        <li ><RouterLink to="/disk"><HardDrive :size="12"/>STORAGE</RouterLink></li>
        <li ><RouterLink to="/process"><Zap :size="12"/>PROCESS</RouterLink></li>
        <li ><RouterLink to="/container"><Container :size="12"/>CONTAINER</RouterLink></li>
        <li ><RouterLink to="/gpu"><Gpu :size="12"/>GPU</RouterLink></li>
      </ul>
    </div>
    <div class="navbar-end">
      <div v-if="true">
        <div class="inline-grid *:[grid-area:1/1]">
          <div class="status status-success animate-ping"></div>
          <div class="status status-success"></div>
        </div>
      </div>
      <div v-else>
        <div class="inline-grid *:[grid-area:1/1]">
          <div class="status status-error animate-ping"></div>
          <div class="status status-error"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>