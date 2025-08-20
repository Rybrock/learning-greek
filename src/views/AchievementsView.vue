<template>
  <div class="min-h-screen bg-gray-950 px-4 py-6">
    <div class="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">Achievements</h1>
        <button @click="router.push('/dashboard')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
      <p class="text-gray-400">Your learning milestones and rewards</p>
    </div>
    
    <!-- Achievement Stats -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="bg-gray-900 rounded-xl border border-gray-800 p-4 text-center">
        <p class="text-3xl font-bold text-purple-400">{{ unlockedCount }}</p>
        <p class="text-sm text-gray-400">Unlocked</p>
      </div>
      <div class="bg-gray-900 rounded-xl border border-gray-800 p-4 text-center">
        <p class="text-3xl font-bold text-blue-400">{{ totalAchievements }}</p>
        <p class="text-sm text-gray-400">Total</p>
      </div>
    </div>
    
    <!-- Achievements List -->
    <div class="space-y-4">
      <div
        v-for="achievement in achievements"
        :key="achievement.id"
        class="bg-gray-900 rounded-xl border p-4"
        :class="achievement.unlockedAt ? 'border-purple-500' : 'border-gray-800 opacity-75'"
      >
        <div class="flex items-start space-x-4">
          <div class="text-4xl">{{ achievement.icon }}</div>
          <div class="flex-1">
            <h3 class="font-semibold mb-1">{{ achievement.title }}</h3>
            <p class="text-sm text-gray-400 mb-2">{{ achievement.description }}</p>
            
            <!-- Progress Bar -->
            <div v-if="!achievement.unlockedAt" class="mb-2">
              <div class="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span>{{ achievement.progress }}/{{ achievement.maxProgress }}</span>
              </div>
              <div class="w-full bg-gray-800 rounded-full h-2">
                <div 
                  class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
                  :style="{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }"
                ></div>
              </div>
            </div>
            
            <!-- Unlocked Date -->
            <div v-if="achievement.unlockedAt" class="text-xs text-green-400">
              ✓ Unlocked {{ formatDate(achievement.unlockedAt) }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const achievements = computed(() => userStore.achievements)
const totalAchievements = computed(() => achievements.value.length)
const unlockedCount = computed(() => 
  achievements.value.filter(a => a.unlockedAt).length
)

const formatDate = (date: Date) => {
  const days = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days} days ago`
}
</script>