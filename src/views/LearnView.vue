<template>
  <div class="min-h-screen bg-gray-950 px-4 py-6 pb-20">
    <!-- Header -->
    <div class="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">Learn Greek</h1>
        <button @click="router.push('/dashboard')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
      <p class="text-gray-400">Choose a lesson to start learning</p>
    </div>
    
    <!-- Lesson Categories -->
    <div class="space-y-6">
      <!-- Basics -->
      <div>
        <h2 class="text-lg font-semibold mb-3 flex items-center">
          <span class="text-2xl mr-2">🌟</span>
          Basics
        </h2>
        <div class="space-y-3">
          <button
            v-for="lesson in basicLessons"
            :key="lesson.id"
            @click="startLesson(lesson)"
            class="w-full bg-gray-900 rounded-xl border border-gray-800 p-4 hover:border-purple-500 transition-all text-left"
          >
            <div class="flex justify-between items-center">
              <div>
                <p class="font-medium mb-1">{{ lesson.title }}</p>
                <p class="text-sm text-gray-400">{{ lesson.description }}</p>
                <div class="flex items-center space-x-2 mt-2">
                  <span class="text-xs px-2 py-1 bg-purple-500/20 rounded-full text-purple-400">
                    {{ lesson.words.length }} words
                  </span>
                  <span class="text-xs text-gray-500">{{ lesson.difficulty }}</span>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm text-purple-400 mb-1">+{{ lesson.xpReward }} XP</p>
                <svg v-if="lesson.completed" class="w-6 h-6 text-green-400 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
      
      <!-- People & Family -->
      <div>
        <h2 class="text-lg font-semibold mb-3 flex items-center">
          <span class="text-2xl mr-2">👨‍👩‍👧‍👦</span>
          People & Family
        </h2>
        <div class="space-y-3">
          <button
            v-for="lesson in familyLessons"
            :key="lesson.id"
            @click="startLesson(lesson)"
            class="w-full bg-gray-900 rounded-xl border border-gray-800 p-4 hover:border-blue-500 transition-all text-left"
          >
            <div class="flex justify-between items-center">
              <div>
                <p class="font-medium mb-1">{{ lesson.title }}</p>
                <p class="text-sm text-gray-400">{{ lesson.description }}</p>
                <div class="flex items-center space-x-2 mt-2">
                  <span class="text-xs px-2 py-1 bg-blue-500/20 rounded-full text-blue-400">
                    {{ lesson.words.length }} words
                  </span>
                  <span class="text-xs text-gray-500">{{ lesson.difficulty }}</span>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm text-blue-400 mb-1">+{{ lesson.xpReward }} XP</p>
                <svg v-if="lesson.completed" class="w-6 h-6 text-green-400 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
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
import { useLessonsStore } from '@/stores/lessons'
import type { Lesson } from '@/stores/lessons'

const router = useRouter()
const route = useRoute()
const lessonsStore = useLessonsStore()

const currentRoute = computed(() => route.path)

const basicLessons = computed(() => 
  lessonsStore.lessons.filter(l => l.category === 'basics')
)

const familyLessons = computed(() => 
  lessonsStore.lessons.filter(l => l.category === 'people')
)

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