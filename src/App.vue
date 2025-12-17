<script setup lang="ts">
import AppNavBar from "./components/AppNavBar.vue";
</script>

<template>
<div class="flex flex-col w-screen h-screen items-center ">
    <div class="flex flex-col w-2/3 h-screen items-center gap-3 ">
        <div class="w-full h-20">
          <AppNavBar />
        </div>
      <div class="w-full h-full">
          <RouterView />
      </div>
    </div>
</div>
</template>

<style scoped>

</style>
