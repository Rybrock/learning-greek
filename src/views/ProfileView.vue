<template>
  <div class="min-h-screen bg-dark-bg px-4 py-6 pb-20">
    <!-- Header -->
    <div class="card mb-6">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">My Profile</h1>
        <button @click="router.push('/dashboard')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- User Info -->
    <div class="card mb-6">
      <div class="flex items-center space-x-4 mb-6">
        <div class="w-20 h-20 bg-gradient-to-r from-purps-500 to-greek-500 rounded-full flex items-center justify-center">
          <span class="text-3xl font-bold text-white">{{ userInitial }}</span>
        </div>
        <div class="flex-1">
          <h2 class="text-xl font-semibold">{{ user?.username }}</h2>
          <p class="text-sm text-dark-muted">{{ user?.email }}</p>
          <div class="flex items-center space-x-2 mt-2">
            <span class="text-sm px-2 py-1 bg-purps-500/20 rounded-full text-purps-400">
              Level {{ userStore.userLevel }}
            </span>
            <span class="text-sm px-2 py-1 bg-orange-500/20 rounded-full text-orange-400">
              🔥 {{ user?.streakDays }} days
            </span>
          </div>
        </div>
      </div>
      
      <!-- XP Progress -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-2">
          <span>Level Progress</span>
          <span class="text-purps-400">{{ userStore.currentLevelProgress }}/{{ userStore.nextLevelXP }} XP</span>
        </div>
        <div class="w-full bg-dark-border rounded-full h-3">
          <div 
            class="bg-gradient-to-r from-purps-500 to-purps-600 h-3 rounded-full transition-all duration-500"
            :style="{ width: `${(userStore.currentLevelProgress / 100) * 100}%` }"
          ></div>
        </div>
      </div>
      
      <div class="text-center text-sm text-dark-muted">
        Total XP: {{ user?.totalXP || 0 }}
      </div>
    </div>
    
    <!-- Statistics -->
    <div class="card mb-6">
      <h3 class="text-lg font-semibold mb-4">Learning Statistics</h3>
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-dark-bg rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-purps-400">{{ learnedWordsCount }}</p>
          <p class="text-xs text-dark-muted">Words Learned</p>
        </div>
        <div class="bg-dark-bg rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-greek-400">{{ completedLessonsCount }}</p>
          <p class="text-xs text-dark-muted">Lessons Complete</p>
        </div>
        <div class="bg-dark-bg rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-orange-400">{{ user?.streakDays || 0 }}</p>
          <p class="text-xs text-dark-muted">Day Streak</p>
        </div>
        <div class="bg-dark-bg rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-yellow-400">{{ achievementsUnlocked }}</p>
          <p class="text-xs text-dark-muted">Achievements</p>
        </div>
      </div>
    </div>
    
    <!-- Goals Progress -->
    <div class="card mb-6">
      <h3 class="text-lg font-semibold mb-4">Goal Progress</h3>
      
      <!-- Weekly Goal -->
      <div class="mb-4">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm">Weekly Goal</span>
          <span class="text-xs text-dark-muted">{{ userStore.weeklyGoal.currentXP }}/{{ userStore.weeklyGoal.xpTarget }} XP</span>
        </div>
        <div class="w-full bg-dark-border rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
            :style="{ width: `${Math.min((userStore.weeklyGoal.currentXP / userStore.weeklyGoal.xpTarget) * 100, 100)}%` }"
          ></div>
        </div>
      </div>
      
      <!-- Monthly Goal -->
      <div>
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm">Monthly Goal</span>
          <span class="text-xs text-dark-muted">{{ userStore.monthlyGoal.currentXP }}/{{ userStore.monthlyGoal.xpTarget }} XP</span>
        </div>
        <div class="w-full bg-dark-border rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
            :style="{ width: `${Math.min((userStore.monthlyGoal.currentXP / userStore.monthlyGoal.xpTarget) * 100, 100)}%` }"
          ></div>
        </div>
      </div>
    </div>
    
    <!-- Settings -->
    <div class="card mb-6">
      <h3 class="text-lg font-semibold mb-4">Settings</h3>
      <div class="space-y-3">
        <button class="w-full flex items-center justify-between p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
          <div class="flex items-center space-x-3">
            <span class="text-xl">🔔</span>
            <span class="text-sm">Notifications</span>
          </div>
          <svg class="w-5 h-5 text-dark-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        
        <button class="w-full flex items-center justify-between p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
          <div class="flex items-center space-x-3">
            <span class="text-xl">🎯</span>
            <span class="text-sm">Daily Goals</span>
          </div>
          <svg class="w-5 h-5 text-dark-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        
        <button class="w-full flex items-center justify-between p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
          <div class="flex items-center space-x-3">
            <span class="text-xl">🔊</span>
            <span class="text-sm">Sound & Voice</span>
          </div>
          <svg class="w-5 h-5 text-dark-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Logout Button -->
    <button
      @click="handleLogout"
      class="w-full p-4 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors font-semibold"
    >
      Sign Out
    </button>
    
    <!-- Bottom Navigation -->
    <nav class="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-border">
      <div class="grid grid-cols-4 py-2">
        <button
          v-for="tab in tabs"
          :key="tab.route"
          @click="router.push(tab.route)"
          class="flex flex-col items-center py-2 text-xs"
          :class="currentRoute === tab.route ? 'text-purps-400' : 'text-dark-muted'"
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
import { useUserStore } from '@/stores/user'
import { useLessonsStore } from '@/stores/lessons'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const lessonsStore = useLessonsStore()

const user = computed(() => userStore.currentUser)
const currentRoute = computed(() => route.path)

const userInitial = computed(() => {
  return user.value?.username.charAt(0).toUpperCase() || 'G'
})

const learnedWordsCount = computed(() => lessonsStore.learnedWords.length)
const completedLessonsCount = computed(() => lessonsStore.completedLessons.length)
const achievementsUnlocked = computed(() => 
  userStore.achievements.filter(a => a.unlockedAt).length
)

const tabs = [
  { route: '/dashboard', icon: '🏠', label: 'Home' },
  { route: '/learn', icon: '📖', label: 'Learn' },
  { route: '/games', icon: '🎮', label: 'Games' },
  { route: '/profile', icon: '👤', label: 'Profile' }
]

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}
</script>