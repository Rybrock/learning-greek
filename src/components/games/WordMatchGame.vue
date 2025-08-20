<template>
  <div class="min-h-screen bg-gray-950 px-4 py-6">
    <!-- Game Header -->
    <div class="card mb-6">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold">Word Match</h2>
        <button @click="router.push('/games')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <!-- Score and Progress -->
      <div class="grid grid-cols-3 gap-4 text-center">
        <div>
          <p class="text-2xl font-bold text-purple-400">{{ score }}</p>
          <p class="text-xs text-gray-400">Score</p>
        </div>
        <div>
          <p class="text-2xl font-bold text-blue-400">{{ correctAnswers }}/{{ totalQuestions }}</p>
          <p class="text-xs text-gray-400">Progress</p>
        </div>
        <div>
          <p class="text-2xl font-bold text-orange-400">{{ combo }}x</p>
          <p class="text-xs text-gray-400">Combo</p>
        </div>
      </div>
    </div>
    
    <!-- Game Content -->
    <div v-if="!gameComplete">
      <!-- Mascot Helper -->
      <MascotMessage 
        v-if="currentWordIndex === 0 && !selectedAnswer"
        message="Tap the speaker to hear the Greek word, then choose the English meaning!"
        title="Tip from Purps"
        type="info"
        image="mascot_learning.png"
        class="mb-4"
      />
      
      <!-- Current Word -->
      <div class="card mb-6 text-center">
        <button
          @click="playWordAudio"
          class="inline-flex items-center space-x-2 mb-4 p-3 bg-purple-500/20 rounded-lg hover:bg-purple-500/30 transition-colors"
        >
          <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          <span class="text-purple-400 font-semibold">Listen</span>
        </button>
        
        <h3 class="text-3xl font-bold mb-2" :class="highlightedWord ? 'text-yellow-400' : ''">
          {{ currentWord?.greek }}
        </h3>
        <p class="text-lg text-gray-400">{{ currentWord?.pronunciation }}</p>
      </div>
      
      <!-- Answer Options -->
      <div class="grid grid-cols-2 gap-4 mb-6">
        <button
          v-for="(option, index) in answerOptions"
          :key="index"
          @click="selectAnswer(option)"
          :disabled="selectedAnswer !== null"
          class="card p-4 text-center transition-all transform hover:scale-105 active:scale-95"
          :class="getOptionClass(option)"
        >
          <p class="font-semibold">{{ option }}</p>
        </button>
      </div>
      
      <!-- Feedback -->
      <div v-if="selectedAnswer">
        <MascotMessage 
          v-if="isCorrect"
          :message="`+${pointsEarned} XP earned!`"
          :title="getSuccessMessage()"
          type="success"
          class="mb-4"
        />
        <MascotMessage 
          v-else
          :message="`The answer is: ${currentWord?.english}`"
          title="Not quite right!"
          type="error"
          class="mb-4"
        />
        
        <button
          @click="nextQuestion"
          class="btn-primary mt-4 w-full"
        >
          Next Word →
        </button>
      </div>
    </div>
    
    <!-- Game Complete -->
    <div v-else class="card text-center">
      <div class="mb-6">
        <img 
          src="/images/mascot.png" 
          alt="Purps Celebrating" 
          class="w-32 h-32 mx-auto mb-4 animate-bounce"
        />
        <h2 class="text-2xl font-bold mb-2">Game Complete!</h2>
        <p class="text-gray-400">You've mastered these words!</p>
      </div>
      
      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="bg-gray-800 rounded-lg p-4">
          <p class="text-3xl font-bold text-purple-400">{{ score }}</p>
          <p class="text-sm text-gray-400">Final Score</p>
        </div>
        <div class="bg-gray-800 rounded-lg p-4">
          <p class="text-3xl font-bold text-green-400">{{ accuracy }}%</p>
          <p class="text-sm text-gray-400">Accuracy</p>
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
import MascotMessage from '@/components/common/MascotMessage.vue'
import type { Word } from '@/stores/lessons'

const router = useRouter()
const lessonsStore = useLessonsStore()
const userStore = useUserStore()

// Game state
const currentWordIndex = ref(0)
const selectedAnswer = ref<string | null>(null)
const isCorrect = ref(false)
const score = ref(0)
const correctAnswers = ref(0)
const combo = ref(1)
const gameComplete = ref(false)
const highlightedWord = ref(false)
const pointsEarned = ref(0)

// Game configuration
const totalQuestions = 10
const gameWords = ref<Word[]>([])
const answerOptions = ref<string[]>([])

const currentWord = computed(() => gameWords.value[currentWordIndex.value])

const accuracy = computed(() => {
  if (currentWordIndex.value === 0) return 0
  return Math.round((correctAnswers.value / currentWordIndex.value) * 100)
})

const getSuccessEmoji = () => {
  const emojis = ['🌟', '✨', '🎯', '💫', '🏆', '🎉', '👏', '💪']
  return emojis[Math.floor(Math.random() * emojis.length)]
}

const getOptionClass = (option: string) => {
  if (!selectedAnswer.value) return 'hover:border-purple-500'
  
  if (option === selectedAnswer.value) {
    return isCorrect.value 
      ? 'border-green-500 bg-green-500/20' 
      : 'border-red-500 bg-red-500/20'
  }
  
  if (option === currentWord.value?.english && !isCorrect.value) {
    return 'border-green-500 bg-green-500/20'
  }
  
  return 'opacity-50'
}

const getSuccessMessage = () => {
  const messages = [
    'Excellent!',
    'Perfect!',
    'You\'re amazing!',
    'Great job!',
    'Fantastic!',
    'Wonderful!',
    'Keep it up!',
    'Brilliant!'
  ]
  return messages[Math.floor(Math.random() * messages.length)]
}

const playWordAudio = async () => {
  highlightedWord.value = true
  await voiceService.speak(currentWord.value?.greek || '', 'el', 0.8)
  highlightedWord.value = false
}

const generateOptions = () => {
  if (!currentWord.value) return
  
  const correctAnswer = currentWord.value.english
  const allWords = lessonsStore.vocabulary.filter(w => w.english !== correctAnswer)
  const wrongAnswers = allWords
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(w => w.english)
  
  answerOptions.value = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5)
}

const selectAnswer = async (answer: string) => {
  if (selectedAnswer.value) return
  
  selectedAnswer.value = answer
  isCorrect.value = answer === currentWord.value?.english
  
  if (isCorrect.value) {
    correctAnswers.value++
    pointsEarned.value = 10 * combo.value
    score.value += pointsEarned.value
    combo.value = Math.min(combo.value + 1, 5)
    
    voiceService.playSuccessSound()
    await voiceService.speak('Σωστά!', 'el') // "Correct!" in Greek
    
    // Update word mastery
    lessonsStore.updateWordMastery(currentWord.value?.id || '', true)
    
    // Update achievements
    userStore.updateAchievementProgress('first_word', 1)
    userStore.updateAchievementProgress('vocabulary_master', lessonsStore.learnedWords.length)
  } else {
    combo.value = 1
    voiceService.playErrorSound()
    
    // Update word mastery
    lessonsStore.updateWordMastery(currentWord.value?.id || '', false)
  }
  
  // Add XP
  if (isCorrect.value) {
    const result = userStore.addXP(pointsEarned.value)
    if (result.leveledUp) {
      // Handle level up celebration
      console.log(`Level up! Now level ${result.newLevel}`)
    }
  }
}

const nextQuestion = () => {
  currentWordIndex.value++
  
  if (currentWordIndex.value >= totalQuestions) {
    gameComplete.value = true
    return
  }
  
  selectedAnswer.value = null
  isCorrect.value = false
  pointsEarned.value = 0
  generateOptions()
  
  // Auto-play the new word
  setTimeout(() => playWordAudio(), 500)
}

const playAgain = () => {
  currentWordIndex.value = 0
  selectedAnswer.value = null
  isCorrect.value = false
  score.value = 0
  correctAnswers.value = 0
  combo.value = 1
  gameComplete.value = false
  pointsEarned.value = 0
  
  initializeGame()
}

const initializeGame = () => {
  gameWords.value = lessonsStore.getRandomWords(totalQuestions, 'easy')
  generateOptions()
  
  // Auto-play first word
  setTimeout(() => playWordAudio(), 1000)
}

onMounted(() => {
  initializeGame()
})
</script>