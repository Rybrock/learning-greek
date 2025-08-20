<template>
  <div class="min-h-screen bg-dark-bg px-4 py-6">
    <!-- Header -->
    <div class="card mb-6">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">Learning Games</h1>
        <button @click="router.push('/dashboard')" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
      <p class="text-dark-muted">Practice Greek in fun, interactive ways!</p>
    </div>
    
    <!-- Game Cards -->
    <div class="space-y-4">
      <!-- Word Match Game -->
      <button
        @click="router.push('/games/word-match')"
        class="card w-full text-left hover:border-purps-500 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <div class="flex items-center space-x-4">
          <div class="w-16 h-16 bg-purps-500/20 rounded-xl flex items-center justify-center animate-pulse-slow">
            <span class="text-3xl">🎯</span>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold mb-1">Word Match</h3>
            <p class="text-sm text-dark-muted">Match Greek words with their English meanings</p>
            <div class="flex items-center space-x-4 mt-2">
              <span class="text-xs text-purps-400">⚡ Quick Game</span>
              <span class="text-xs text-green-400">🏆 +50 XP</span>
            </div>
          </div>
          <svg class="w-5 h-5 text-dark-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </button>
      
      <!-- Sentence Builder -->
      <button
        @click="router.push('/games/sentence-builder')"
        class="card w-full text-left hover:border-greek-500 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <div class="flex items-center space-x-4">
          <div class="w-16 h-16 bg-greek-500/20 rounded-xl flex items-center justify-center animate-wiggle">
            <span class="text-3xl">🏗️</span>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold mb-1">Sentence Builder</h3>
            <p class="text-sm text-dark-muted">Construct Greek sentences word by word</p>
            <div class="flex items-center space-x-4 mt-2">
              <span class="text-xs text-greek-400">📚 Grammar</span>
              <span class="text-xs text-green-400">🏆 +100 XP</span>
            </div>
          </div>
          <svg class="w-5 h-5 text-dark-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </button>
      
      <!-- Pronunciation Practice -->
      <button
        @click="playComingSoon"
        class="card w-full text-left opacity-75 hover:border-orange-500 transition-all"
      >
        <div class="flex items-center space-x-4">
          <div class="w-16 h-16 bg-orange-500/20 rounded-xl flex items-center justify-center animate-float">
            <span class="text-3xl">🎤</span>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold mb-1">Pronunciation Practice</h3>
            <p class="text-sm text-dark-muted">Perfect your Greek pronunciation</p>
            <div class="flex items-center space-x-4 mt-2">
              <span class="text-xs text-orange-400">🗣️ Speaking</span>
              <span class="text-xs text-yellow-400">Coming Soon</span>
            </div>
          </div>
          <div class="px-2 py-1 bg-yellow-500/20 rounded-lg">
            <span class="text-xs text-yellow-400">Soon</span>
          </div>
        </div>
      </button>
      
      <!-- Memory Cards -->
      <button
        @click="playComingSoon"
        class="card w-full text-left opacity-75 hover:border-pink-500 transition-all"
      >
        <div class="flex items-center space-x-4">
          <div class="w-16 h-16 bg-pink-500/20 rounded-xl flex items-center justify-center animate-bounce-slow">
            <span class="text-3xl">🃏</span>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold mb-1">Memory Cards</h3>
            <p class="text-sm text-dark-muted">Match pairs of Greek words and images</p>
            <div class="flex items-center space-x-4 mt-2">
              <span class="text-xs text-pink-400">🧠 Memory</span>
              <span class="text-xs text-yellow-400">Coming Soon</span>
            </div>
          </div>
          <div class="px-2 py-1 bg-yellow-500/20 rounded-lg">
            <span class="text-xs text-yellow-400">Soon</span>
          </div>
        </div>
      </button>
    </div>
    
    <!-- Daily Challenge -->
    <div class="card mt-6 bg-gradient-to-r from-purps-500/10 to-greek-500/10 border-purps-500/50">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-lg font-semibold">Daily Challenge</h3>
        <span class="text-xs px-2 py-1 bg-purps-500/20 rounded-full text-purps-400">New!</span>
      </div>
      <p class="text-sm text-dark-muted mb-4">Complete today's challenge for bonus XP!</p>
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <span class="text-2xl">🔥</span>
          <div>
            <p class="text-sm font-medium">Word Marathon</p>
            <p class="text-xs text-dark-muted">Learn 15 new words</p>
          </div>
        </div>
        <button 
          @click="router.push('/games/word-match')"
          class="px-4 py-2 bg-purps-500 text-white rounded-lg hover:bg-purps-600 transition-colors"
        >
          Start
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { voiceService } from '@/services/voice'

const router = useRouter()

const playComingSoon = () => {
  voiceService.playErrorSound()
}
</script>