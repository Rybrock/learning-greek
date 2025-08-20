<template>
  <div class="min-h-screen bg-gray-950">
    <!-- Mobile Header -->
    <header class="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 px-4 py-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-r from-purps-500 to-greek-500 rounded-full flex items-center justify-center">
            <span class="text-white font-bold">{{ userInitial }}</span>
          </div>
          <div>
            <p class="text-sm font-semibold">{{ user?.username }}</p>
            <p class="text-xs text-gray-400">Level {{ userStore.userLevel }}</p>
          </div>
        </div>
        
        <div class="flex items-center space-x-4">
          <div class="text-center">
            <p class="text-lg font-bold text-orange-400">🔥 {{ user?.streakDays }}</p>
            <p class="text-xs text-gray-400">Streak</p>
          </div>
          <button @click="router.push('/profile')" class="p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    
    <!-- Main Content -->
    <main class="px-4 py-6 pb-20">
      <!-- Mascot Welcome -->
      <div class="card mb-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
        <div class="flex items-center space-x-4">
          <img 
            src="/images/mascot_learning.png" 
            alt="Purps Learning" 
            class="w-20 h-20 animate-wiggle"
          />
          <div class="flex-1">
            <h2 class="text-lg font-semibold mb-1">Welcome back, {{ user?.username }}!</h2>
            <p class="text-sm text-gray-400">Let's continue learning Greek today! 🇬🇷</p>
          </div>
        </div>
      </div>
      
      <!-- Progress Card -->
      <div class="card mb-6">
        <h2 class="text-lg font-semibold mb-4">Today's Progress</h2>
        
        <div class="space-y-4">
          <!-- XP Progress -->
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span>XP Goal</span>
              <span class="text-purple-400">{{ dailyXP }}/{{ dailyGoal.xpTarget }}</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
              <div 
                class="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                :style="{ width: `${Math.min((dailyXP / dailyGoal.xpTarget) * 100, 100)}%` }"
              ></div>
            </div>
          </div>
          
          <!-- Words Progress -->
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span>Words Learned</span>
              <span class="text-blue-400">{{ dailyWords }}/{{ dailyGoal.wordsTarget }}</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
              <div 
                class="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                :style="{ width: `${Math.min((dailyWords / dailyGoal.wordsTarget) * 100, 100)}%` }"
              ></div>
            </div>
          </div>
          
          <!-- Time Progress -->
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span>Minutes Practiced</span>
              <span class="text-orange-400">{{ dailyMinutes }}/{{ dailyGoal.minutesTarget }}</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
              <div 
                class="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-500"
                :style="{ width: `${Math.min((dailyMinutes / dailyGoal.minutesTarget) * 100, 100)}%` }"
              ></div>
            </div>
          </div>
        </div>
        
        <div v-if="!dailyGoal.completed && allGoalsComplete" class="mt-4 p-3 bg-green-500/20 rounded-lg text-center">
          <p class="text-green-400 font-semibold animate-pulse">🎉 All daily goals completed!</p>
        </div>
      </div>
      
      <!-- Quick Actions -->
      <div class="grid grid-cols-2 gap-4 mb-6">
        <button
          @click="router.push('/learn')"
          class="card p-4 text-center hover:border-purple-500 transition-all transform hover:scale-105 active:scale-95">
        >
          <div class="text-3xl mb-2 animate-bounce-slow">📚</div>
          <p class="font-semibold">Learn</p>
          <p class="text-xs text-gray-400 mt-1">New words & phrases</p>
        </button>
        
        <button
          @click="router.push('/games')"
          class="card p-4 text-center hover:border-blue-500 transition-all transform hover:scale-105 active:scale-95">
        >
          <div class="text-3xl mb-2 animate-wiggle">🎮</div>
          <p class="font-semibold">Play</p>
          <p class="text-xs text-gray-400 mt-1">Fun learning games</p>
        </button>
        
        <button
          @click="router.push('/practice')"
          class="card p-4 text-center hover:border-orange-500 transition-all transform hover:scale-105 active:scale-95"
        >
          <div class="text-3xl mb-2 animate-pulse-slow">🎯</div>
          <p class="font-semibold">Practice</p>
          <p class="text-xs text-gray-400 mt-1">Review & improve</p>
        </button>
        
        <button
          @click="router.push('/achievements')"
          class="card p-4 text-center hover:border-yellow-500 transition-all transform hover:scale-105 active:scale-95"
        >
          <div class="text-3xl mb-2 animate-float">🏆</div>
          <p class="font-semibold">Achievements</p>
          <p class="text-xs text-gray-400 mt-1">{{ unlockedCount }} unlocked</p>
        </button>
      </div>
      
      <!-- Recent Achievements -->
      <div v-if="recentAchievements.length > 0" class="card">
        <h3 class="text-lg font-semibold mb-3">Recent Achievements</h3>
        <div class="space-y-2">
          <div 
            v-for="achievement in recentAchievements"
            :key="achievement.id"
            class="flex items-center space-x-3 p-2 bg-gray-800 rounded-lg">
          >
            <span class="text-2xl">{{ achievement.icon }}</span>
            <div class="flex-1">
              <p class="font-medium text-sm">{{ achievement.title }}</p>
              <p class="text-xs text-gray-400">{{ achievement.description }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Continue Learning -->
      <div class="card mt-6">
        <h3 class="text-lg font-semibold mb-3">Continue Learning</h3>
        <div class="space-y-3">
          <button
            v-for="lesson in nextLessons"
            :key="lesson.id"
            @click="startLesson(lesson)"
            class="w-full p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors text-left">
          >
            <div class="flex justify-between items-center">
              <div>
                <p class="font-medium">{{ lesson.title }}</p>
                <p class="text-sm text-gray-400">{{ lesson.description }}</p>
              </div>
              <div class="text-right">
                <p class="text-sm text-purple-400">+{{ lesson.xpReward }} XP</p>
                <span v-if="lesson.completed" class="text-xs text-green-400">✓ Done</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </main>
    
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
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useLessonsStore } from '@/stores/lessons'
import type { Lesson } from '@/stores/lessons'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const lessonsStore = useLessonsStore()

const user = computed(() => userStore.currentUser)
const dailyGoal = computed(() => userStore.dailyGoal)
const currentRoute = computed(() => route.path)

// Mock daily progress data
const dailyXP = ref(30)
const dailyWords = ref(6)
const dailyMinutes = ref(8)

const userInitial = computed(() => {
  return user.value?.username.charAt(0).toUpperCase() || 'G'
})

const allGoalsComplete = computed(() => {
  return dailyXP.value >= dailyGoal.value.xpTarget &&
         dailyWords.value >= dailyGoal.value.wordsTarget &&
         dailyMinutes.value >= dailyGoal.value.minutesTarget
})

const unlockedCount = computed(() => {
  return userStore.achievements.filter(a => a.unlockedAt).length
})

const recentAchievements = computed(() => {
  return userStore.achievements
    .filter(a => a.unlockedAt)
    .sort((a, b) => (b.unlockedAt?.getTime() || 0) - (a.unlockedAt?.getTime() || 0))
    .slice(0, 2)
})

const nextLessons = computed(() => {
  return lessonsStore.lessons.slice(0, 3)
})

const tabs = [
  { route: '/dashboard', icon: '🏠', label: 'Home' },
  { route: '/learn', icon: '📖', label: 'Learn' },
  { route: '/games', icon: '🎮', label: 'Games' },
  { route: '/profile', icon: '👤', label: 'Profile' }
]

const startLesson = (lesson: Lesson) => {
  lessonsStore.startLesson(lesson.id)
  router.push(`/learn/${lesson.id}`)
}
</script>