<template>
  <div class="min-h-screen bg-gray-950 px-4 py-6">
    <div v-if="currentLesson" class="max-w-2xl mx-auto">
      <!-- Lesson Header -->
      <div class="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <h1 class="text-xl font-bold">{{ currentLesson.title }}</h1>
          <button @click="router.push('/learn')" class="p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Progress -->
        <div class="mb-4">
          <div class="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span class="text-purple-400">{{ currentWordIndex + 1 }}/{{ currentLesson.words.length }}</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-2">
            <div 
              class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
              :style="{ width: `${((currentWordIndex + 1) / currentLesson.words.length) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>
      
      <!-- Word Card -->
      <div v-if="!lessonComplete && currentWord" class="bg-gray-900 rounded-2xl border border-gray-800 p-8 text-center mb-6">
        <div class="mb-6">
          <h2 class="text-4xl font-bold mb-3">{{ currentWord.greek }}</h2>
          <p class="text-xl text-gray-400 mb-2">{{ currentWord.pronunciation }}</p>
          <p class="text-2xl">{{ currentWord.english }}</p>
        </div>
        
        <button
          @click="playAudio"
          class="inline-flex items-center space-x-2 px-6 py-3 bg-purple-500/20 rounded-xl hover:bg-purple-500/30 transition-colors"
        >
          <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          <span class="text-purple-400 font-semibold">Listen</span>
        </button>
      </div>
      
      <!-- Action Buttons -->
      <div v-if="!lessonComplete" class="flex space-x-4">
        <button
          @click="markAsLearned"
          class="flex-1 btn-primary"
        >
          Got it! Next →
        </button>
      </div>
      
      <!-- Lesson Complete -->
      <div v-else class="bg-gray-900 rounded-2xl border border-gray-800 p-8 text-center">
        <div class="mb-6">
          <p class="text-6xl mb-4">🎉</p>
          <h2 class="text-2xl font-bold mb-2">Lesson Complete!</h2>
          <p class="text-gray-400">You learned {{ currentLesson.words.length }} new words!</p>
        </div>
        
        <div class="bg-gray-800 rounded-xl p-4 mb-6">
          <p class="text-3xl font-bold text-purple-400">+{{ currentLesson.xpReward }} XP</p>
          <p class="text-sm text-gray-400 mt-1">Earned</p>
        </div>
        
        <div class="space-y-3">
          <button @click="router.push('/practice')" class="btn-primary w-full">
            Practice These Words
          </button>
          <button @click="router.push('/learn')" class="btn-secondary w-full">
            Back to Lessons
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLessonsStore } from '@/stores/lessons'
import { useUserStore } from '@/stores/user'
import { voiceService } from '@/services/voice'

const route = useRoute()
const router = useRouter()
const lessonsStore = useLessonsStore()
const userStore = useUserStore()

const currentWordIndex = ref(0)
const lessonComplete = ref(false)

const currentLesson = computed(() => lessonsStore.currentLesson)
const currentWord = computed(() => currentLesson.value?.words[currentWordIndex.value])

const playAudio = async () => {
  if (currentWord.value) {
    await voiceService.speak(currentWord.value.greek, 'el', 0.8)
  }
}

const markAsLearned = () => {
  if (currentWord.value) {
    lessonsStore.updateWordMastery(currentWord.value.id, true)
    
    if (currentWordIndex.value < (currentLesson.value?.words.length || 0) - 1) {
      currentWordIndex.value++
      // Auto-play the new word
      setTimeout(() => playAudio(), 500)
    } else {
      completeLesson()
    }
  }
}

const completeLesson = () => {
  if (currentLesson.value) {
    const xpEarned = lessonsStore.completeLesson(currentLesson.value.id, 100)
    userStore.addXP(xpEarned)
    lessonComplete.value = true
    voiceService.playSuccessSound()
  }
}

onMounted(() => {
  const lessonId = route.params.lessonId as string
  lessonsStore.startLesson(lessonId)
  
  // Auto-play first word
  setTimeout(() => playAudio(), 1000)
})
</script>