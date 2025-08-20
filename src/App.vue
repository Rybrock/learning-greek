<script setup lang="ts">
import { RouterView } from 'vue-router'
import { onMounted } from 'vue'

onMounted(() => {
  // Set dark mode by default
  document.documentElement.classList.add('dark')
})
</script>

<template>
  <RouterView />
</template>
