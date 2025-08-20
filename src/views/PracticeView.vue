<template>
  <div class="min-h-screen bg-gray-950 px-4 py-6 pb-20">
    <div class="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">Practice</h1>
        <button @click="router.push('/dashboard')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
      <p class="text-gray-400">Review and strengthen your Greek knowledge</p>
    </div>
    
    <div class="text-center py-12">
      <p class="text-6xl mb-4">🚧</p>
      <h2 class="text-xl font-bold mb-2">Practice Mode Coming Soon!</h2>
      <p class="text-gray-400 mb-6">We're building amazing practice exercises for you</p>
      <button @click="router.push('/games')" class="btn-primary">
        Play Games Instead
      </button>
    </div>
    
    <!-- Bottom Navigation -->
    <nav class="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800">
      <div class="grid grid-cols-4 py-2">
        <button
          v-for="tab in tabs"
          :key="tab.route"
          @click="router.push(tab.route)"
          class="flex flex-col items-center py-2 text-xs"
          :class="currentRoute === tab.route ? 'text-purple-400' : 'text-gray-400'"
        >
          <span class="text-2xl mb-1">{{ tab.icon }}</span>
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const currentRoute = computed(() => route.path)

const tabs = [
  { route: '/dashboard', icon: '🏠', label: 'Home' },
  { route: '/learn', icon: '📖', label: 'Learn' },
  { route: '/games', icon: '🎮', label: 'Games' },
  { route: '/profile', icon: '👤', label: 'Profile' }
]
</script>