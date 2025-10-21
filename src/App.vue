<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import { Toast } from 'primevue';
</script>

<template>
  <div class="min-h-screen p-6">
    <Toast />
    <NavBar />
    <div class="max-w-2xl mx-auto mt-6">
      <router-view />
    </div>
  </div>
</template>

<style scoped></style>
