<template>
  <div class="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-xl">
    <img 
      :src="`/images/${image}`" 
      :alt="altText" 
      :class="['w-16 h-16', animationClass]"
    />
    <div class="flex-1">
      <p class="font-semibold text-sm" v-if="title">{{ title }}</p>
      <p class="text-sm" :class="messageClass">{{ message }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface Props {
  message: string
  title?: string
  type?: 'success' | 'error' | 'info' | 'celebration'
  image?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  image: 'mascot.png'
})

const animationClass = computed(() => {
  switch (props.type) {
    case 'success':
    case 'celebration':
      return 'animate-bounce'
    case 'error':
      return 'animate-wiggle'
    default:
      return 'animate-pulse-slow'
  }
})

const messageClass = computed(() => {
  switch (props.type) {
    case 'success':
      return 'text-green-400'
    case 'error':
      return 'text-red-400'
    case 'celebration':
      return 'text-yellow-400'
    default:
      return 'text-gray-300'
  }
})

const altText = computed(() => {
  return props.type === 'celebration' ? 'Purps Celebrating' : 'Purps Mascot'
})
</script>