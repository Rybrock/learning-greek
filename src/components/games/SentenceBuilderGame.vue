<template>
  <div class="min-h-screen bg-gray-950 px-4 py-6">
    <!-- Game Header -->
    <div class="card mb-6">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold">Sentence Builder</h2>
        <button @click="router.push('/games')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <!-- Progress Bar -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span>Progress</span>
          <span class="text-purps-400">{{ currentSentenceIndex + 1 }}/{{ totalSentences }}</span>
        </div>
        <div class="w-full bg-dark-border rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-purps-500 to-greek-500 h-2 rounded-full transition-all duration-500"
            :style="{ width: `${((currentSentenceIndex + 1) / totalSentences) * 100}%` }"
          ></div>
        </div>
      </div>
      
      <!-- Score -->
      <div class="text-center">
        <p class="text-3xl font-bold text-purps-400">{{ score }}</p>
        <p class="text-sm text-dark-muted">Score</p>
      </div>
    </div>
    
    <!-- Game Content -->
    <div v-if="!gameComplete">
      <!-- English Sentence -->
      <div class="card mb-6">
        <p class="text-sm text-dark-muted mb-2">Translate to Greek:</p>
        <p class="text-xl font-semibold">{{ currentSentence?.english }}</p>
      </div>
      
      <!-- Build Area -->
      <div class="card mb-6 min-h-[120px]">
        <p class="text-sm text-dark-muted mb-3">Your sentence:</p>
        <div class="flex flex-wrap gap-2 mb-4 min-h-[40px]">
          <div
            v-for="(word, index) in selectedWords"
            :key="`selected-${index}`"
            @click="removeWord(index)"
            class="inline-block px-3 py-2 bg-purps-500/20 border border-purps-500 rounded-lg cursor-pointer transform transition-all hover:scale-105 active:scale-95"
          >
            <span class="font-medium">{{ word }}</span>
          </div>
          <div v-if="selectedWords.length === 0" class="text-dark-muted italic">
            Tap words below to build your sentence
          </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="flex space-x-2">
          <button
            @click="playAudio"
            class="flex-1 btn-secondary flex items-center justify-center space-x-2 py-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
            <span>Listen</span>
          </button>
          
          <button
            @click="clearSentence"
            class="px-4 py-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
      
      <!-- Word Options -->
      <div class="card mb-6">
        <p class="text-sm text-dark-muted mb-3">Available words:</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="(word, index) in availableWords"
            :key="`available-${index}`"
            @click="addWord(word)"
            :disabled="!word.available"
            class="px-3 py-2 rounded-lg transition-all transform"
            :class="word.available 
              ? 'bg-dark-bg border border-dark-border hover:border-greek-500 hover:scale-105 active:scale-95' 
              : 'bg-dark-bg/50 opacity-30 cursor-not-allowed'"
          >
            <span class="font-medium">{{ word.text }}</span>
          </button>
        </div>
      </div>
      
      <!-- Submit Button -->
      <button
        @click="checkAnswer"
        :disabled="selectedWords.length === 0"
        class="btn-primary w-full"
        :class="selectedWords.length === 0 ? 'opacity-50 cursor-not-allowed' : ''"
      >
        Check Answer
      </button>
      
      <!-- Feedback -->
      <div v-if="showFeedback" class="card mt-6 text-center animate-float">
        <div v-if="isCorrect" class="text-green-400">
          <p class="text-4xl mb-2">🎉</p>
          <p class="text-lg font-bold">Perfect!</p>
          <p class="text-sm text-dark-muted mt-2">+{{ pointsEarned }} XP</p>
        </div>
        <div v-else class="text-red-400">
          <p class="text-4xl mb-2">🤔</p>
          <p class="text-lg font-bold">Not quite right</p>
          <p class="text-sm text-dark-muted mt-2">Correct: {{ currentSentence?.greek }}</p>
        </div>
        
        <button
          @click="nextSentence"
          class="btn-primary mt-4 w-full"
        >
          Next Sentence →
        </button>
      </div>
    </div>
    
    <!-- Game Complete -->
    <div v-else class="card text-center">
      <div class="mb-6">
        <p class="text-6xl mb-4 animate-bounce">🏆</p>
        <h2 class="text-2xl font-bold mb-2">Excellent Work!</h2>
        <p class="text-dark-muted">You're becoming a Greek sentence master!</p>
      </div>
      
      <div class="bg-dark-bg rounded-lg p-6 mb-6">
        <p class="text-4xl font-bold text-purps-400 mb-2">{{ score }}</p>
        <p class="text-sm text-dark-muted">Total Score</p>
        <div class="mt-4 pt-4 border-t border-dark-border">
          <p class="text-2xl font-bold text-green-400">{{ accuracy }}%</p>
          <p class="text-sm text-dark-muted">Accuracy</p>
        </div>
      </div>
      
      <div class="space-y-3">
        <button @click="playAgain" class="btn-primary w-full">
          Play Again
        </button>
        <button @click="router.push('/games')" class="btn-secondary w-full">
          Back to Games
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useLessonsStore } from '@/stores/lessons'
import { useUserStore } from '@/stores/user'
import { voiceService } from '@/services/voice'
import type { Sentence } from '@/stores/lessons'

const router = useRouter()
const lessonsStore = useLessonsStore()
const userStore = useUserStore()

// Game state
const currentSentenceIndex = ref(0)
const selectedWords = ref<string[]>([])
const availableWords = ref<Array<{ text: string; available: boolean }>>([])
const showFeedback = ref(false)
const isCorrect = ref(false)
const score = ref(0)
const correctAnswers = ref(0)
const gameComplete = ref(false)
const pointsEarned = ref(0)

// Game configuration
const totalSentences = 5
const gameSentences = ref<Sentence[]>([])

const currentSentence = computed(() => gameSentences.value[currentSentenceIndex.value])

const accuracy = computed(() => {
  if (currentSentenceIndex.value === 0) return 0
  return Math.round((correctAnswers.value / currentSentenceIndex.value) * 100)
})

const initializeSentence = () => {
  if (!currentSentence.value) return
  
  // Split the Greek sentence into words and add some distractors
  const correctWords = currentSentence.value.greek.split(' ')
  const distractorWords = ['το', 'και', 'είναι', 'από', 'με', 'για']
  
  // Mix correct words with some distractors
  const allWords = [...correctWords, ...distractorWords.slice(0, 2)]
  
  // Shuffle the words
  availableWords.value = allWords
    .sort(() => Math.random() - 0.5)
    .map(word => ({ text: word, available: true }))
  
  selectedWords.value = []
  showFeedback.value = false
}

const addWord = (word: { text: string; available: boolean }) => {
  if (!word.available) return
  
  selectedWords.value.push(word.text)
  word.available = false
  voiceService.playSuccessSound()
}

const removeWord = (index: number) => {
  const word = selectedWords.value[index]
  selectedWords.value.splice(index, 1)
  
  const availableWord = availableWords.value.find(w => w.text === word)
  if (availableWord) {
    availableWord.available = true
  }
}

const clearSentence = () => {
  selectedWords.value = []
  availableWords.value.forEach(word => {
    word.available = true
  })
}

const playAudio = async () => {
  await voiceService.speak(currentSentence.value?.greek || '', 'el', 0.8)
}

const checkAnswer = async () => {
  const userAnswer = selectedWords.value.join(' ')
  const correctAnswer = currentSentence.value?.greek
  
  isCorrect.value = userAnswer === correctAnswer
  showFeedback.value = true
  
  if (isCorrect.value) {
    correctAnswers.value++
    pointsEarned.value = 20
    score.value += pointsEarned.value
    
    voiceService.playSuccessSound()
    await voiceService.speak('Τέλεια!', 'el') // "Perfect!" in Greek
    
    // Add XP and update achievements
    const result = userStore.addXP(pointsEarned.value)
    if (result.leveledUp) {
      console.log(`Level up! Now level ${result.newLevel}`)
    }
  } else {
    voiceService.playErrorSound()
    
    // Show the correct answer with audio
    setTimeout(async () => {
      await voiceService.speak(correctAnswer || '', 'el', 0.7)
    }, 1000)
  }
}

const nextSentence = () => {
  currentSentenceIndex.value++
  
  if (currentSentenceIndex.value >= totalSentences) {
    gameComplete.value = true
    return
  }
  
  initializeSentence()
}

const playAgain = () => {
  currentSentenceIndex.value = 0
  score.value = 0
  correctAnswers.value = 0
  gameComplete.value = false
  pointsEarned.value = 0
  
  initializeGame()
}

const initializeGame = () => {
  // Get random sentences for the game
  gameSentences.value = lessonsStore.sentences
    .sort(() => Math.random() - 0.5)
    .slice(0, totalSentences)
  
  initializeSentence()
}

onMounted(() => {
  initializeGame()
})
</script>