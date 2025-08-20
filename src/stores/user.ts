import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  username: string
  email: string
  createdAt: Date
  streakDays: number
  totalXP: number
  level: number
  avatarUrl?: string
}

export interface DailyGoal {
  xpTarget: number
  wordsTarget: number
  minutesTarget: number
  completed: boolean
  date: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: Date
  progress: number
  maxProgress: number
}

export const useUserStore = defineStore('user', () => {
  const currentUser = ref<User | null>(null)
  const isAuthenticated = ref(false)
  const dailyGoal = ref<DailyGoal>({
    xpTarget: 50,
    wordsTarget: 10,
    minutesTarget: 15,
    completed: false,
    date: new Date().toISOString().split('T')[0]
  })
  const weeklyGoal = ref({
    xpTarget: 300,
    daysTarget: 5,
    currentXP: 0,
    activeDays: 0
  })
  const monthlyGoal = ref({
    xpTarget: 1000,
    streakTarget: 20,
    currentXP: 0,
    currentStreak: 0
  })
  const achievements = ref<Achievement[]>([
    {
      id: 'first_word',
      title: 'First Word',
      description: 'Learn your first Greek word',
      icon: '🌱',
      progress: 0,
      maxProgress: 1
    },
    {
      id: 'week_warrior',
      title: 'Week Warrior',
      description: 'Complete 7 days in a row',
      icon: '⚔️',
      progress: 0,
      maxProgress: 7
    },
    {
      id: 'vocabulary_master',
      title: 'Vocabulary Master',
      description: 'Learn 100 words',
      icon: '📚',
      progress: 0,
      maxProgress: 100
    },
    {
      id: 'pronunciation_pro',
      title: 'Pronunciation Pro',
      description: 'Perfect pronunciation on 50 words',
      icon: '🎤',
      progress: 0,
      maxProgress: 50
    }
  ])

  const userLevel = computed(() => {
    if (!currentUser.value) return 1
    return Math.floor(currentUser.value.totalXP / 100) + 1
  })

  const nextLevelXP = computed(() => {
    return userLevel.value * 100
  })

  const currentLevelProgress = computed(() => {
    if (!currentUser.value) return 0
    return currentUser.value.totalXP % 100
  })

  function login(user: User) {
    currentUser.value = user
    isAuthenticated.value = true
    localStorage.setItem('user', JSON.stringify(user))
  }

  function logout() {
    currentUser.value = null
    isAuthenticated.value = false
    localStorage.removeItem('user')
  }

  function addXP(amount: number) {
    if (currentUser.value) {
      currentUser.value.totalXP += amount
      weeklyGoal.value.currentXP += amount
      monthlyGoal.value.currentXP += amount
      
      // Check for level up
      const newLevel = Math.floor(currentUser.value.totalXP / 100) + 1
      if (newLevel > currentUser.value.level) {
        currentUser.value.level = newLevel
        return { leveledUp: true, newLevel }
      }
    }
    return { leveledUp: false }
  }

  function updateStreak() {
    if (currentUser.value && dailyGoal.value.completed) {
      currentUser.value.streakDays++
      monthlyGoal.value.currentStreak = currentUser.value.streakDays
    }
  }

  function unlockAchievement(achievementId: string) {
    const achievement = achievements.value.find(a => a.id === achievementId)
    if (achievement && !achievement.unlockedAt) {
      achievement.unlockedAt = new Date()
      return achievement
    }
    return null
  }

  function updateAchievementProgress(achievementId: string, progress: number) {
    const achievement = achievements.value.find(a => a.id === achievementId)
    if (achievement) {
      achievement.progress = Math.min(progress, achievement.maxProgress)
      if (achievement.progress >= achievement.maxProgress && !achievement.unlockedAt) {
        return unlockAchievement(achievementId)
      }
    }
    return null
  }

  // Initialize from localStorage
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
    isAuthenticated.value = true
  }

  return {
    currentUser,
    isAuthenticated,
    dailyGoal,
    weeklyGoal,
    monthlyGoal,
    achievements,
    userLevel,
    nextLevelXP,
    currentLevelProgress,
    login,
    logout,
    addXP,
    updateStreak,
    unlockAchievement,
    updateAchievementProgress
  }
})