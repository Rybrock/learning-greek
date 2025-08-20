<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="card max-w-md w-full animate-float">
      <div class="text-center mb-8">
        <img 
          src="/images/mascot.png" 
          alt="Purps Mascot" 
          class="w-32 h-32 mx-auto mb-4 animate-bounce-slow"
        />
        <h1 class="text-4xl font-display font-bold text-purple-400 mb-2">
          Learn with Purps
        </h1>
        <p class="text-gray-400">Start your Greek learning journey</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label for="username" class="block text-sm font-medium mb-2">
            Username
          </label>
          <input
            id="username"
            v-model="form.username"
            type="text"
            required
            class="input-field w-full"
            placeholder="Enter your username"
          />
        </div>
        
        <div>
          <label for="email" class="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="input-field w-full"
            placeholder="your@email.com"
          />
        </div>
        
        <div>
          <label for="password" class="block text-sm font-medium mb-2">
            Password
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            required
            class="input-field w-full"
            placeholder="••••••••"
          />
        </div>
        
        <div class="flex items-center justify-between">
          <label class="flex items-center">
            <input
              v-model="rememberMe"
              type="checkbox"
              class="rounded border-gray-700 bg-gray-800 text-purple-600 focus:ring-purple-500"
            />
            <span class="ml-2 text-sm">Remember me</span>
          </label>
          
          <button
            type="button"
            @click="isSignUp = !isSignUp"
            class="text-sm text-purple-400 hover:text-purple-300"
          >
            {{ isSignUp ? 'Already have an account?' : 'Need an account?' }}
          </button>
        </div>
        
        <button
          type="submit"
          class="btn-primary w-full flex items-center justify-center space-x-2"
          :disabled="isLoading"
        >
          <span v-if="!isLoading">
            {{ isSignUp ? 'Create Account' : 'Sign In' }}
          </span>
          <span v-else class="flex items-center space-x-2">
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
                fill="none"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>Loading...</span>
          </span>
        </button>
        
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-700"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-gray-950 text-gray-400">Or continue as</span>
          </div>
        </div>
        
        <button
          type="button"
          @click="continueAsGuest"
          class="btn-secondary w-full"
        >
          Guest Learner
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { voiceService } from '@/services/voice'

const router = useRouter()
const userStore = useUserStore()

const isSignUp = ref(false)
const isLoading = ref(false)
const rememberMe = ref(false)

const form = reactive({
  username: '',
  email: '',
  password: ''
})

const handleSubmit = async () => {
  isLoading.value = true
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Create user object
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    username: form.username,
    email: form.email,
    createdAt: new Date(),
    streakDays: 0,
    totalXP: 0,
    level: 1
  }
  
  userStore.login(user)
  voiceService.playSuccessSound()
  
  // Greek welcome message
  await voiceService.speak('Καλώς ήρθες!', 'el')
  
  isLoading.value = false
  router.push('/dashboard')
}

const continueAsGuest = () => {
  const guestUser = {
    id: 'guest',
    username: 'Guest Learner',
    email: 'guest@learnwithpurps.com',
    createdAt: new Date(),
    streakDays: 0,
    totalXP: 0,
    level: 1
  }
  
  userStore.login(guestUser)
  voiceService.playSuccessSound()
  router.push('/dashboard')
}
</script>