import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Word {
  id: string
  greek: string
  english: string
  pronunciation: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  audioUrl?: string
  imageUrl?: string
  examples?: string[]
  learned?: boolean
  masteryLevel?: number // 0-5
}

export interface Sentence {
  id: string
  greek: string
  english: string
  pronunciation: string
  difficulty: 'easy' | 'medium' | 'hard'
  words: string[] // word IDs
  audioUrl?: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  words: Word[]
  sentences: Sentence[]
  xpReward: number
  completed?: boolean
  completedAt?: Date
  score?: number
}

export const useLessonsStore = defineStore('lessons', () => {
  const currentLesson = ref<Lesson | null>(null)
  const completedLessons = ref<string[]>([])
  const learnedWords = ref<Word[]>([])
  const masteredWords = ref<Word[]>([])
  
  // Sample Greek vocabulary data
  const vocabulary = ref<Word[]>([
    // Greetings
    { id: 'w1', greek: 'Γεια σου', english: 'Hello', pronunciation: 'Yia sou', category: 'greetings', difficulty: 'easy' },
    { id: 'w2', greek: 'Καλημέρα', english: 'Good morning', pronunciation: 'Kalimera', category: 'greetings', difficulty: 'easy' },
    { id: 'w3', greek: 'Καληνύχτα', english: 'Good night', pronunciation: 'Kalinichta', category: 'greetings', difficulty: 'easy' },
    { id: 'w4', greek: 'Ευχαριστώ', english: 'Thank you', pronunciation: 'Efcharistó', category: 'greetings', difficulty: 'easy' },
    { id: 'w5', greek: 'Παρακαλώ', english: 'Please/You\'re welcome', pronunciation: 'Parakaló', category: 'greetings', difficulty: 'easy' },
    
    // Numbers
    { id: 'w6', greek: 'ένα', english: 'one', pronunciation: 'ena', category: 'numbers', difficulty: 'easy' },
    { id: 'w7', greek: 'δύο', english: 'two', pronunciation: 'dyo', category: 'numbers', difficulty: 'easy' },
    { id: 'w8', greek: 'τρία', english: 'three', pronunciation: 'tria', category: 'numbers', difficulty: 'easy' },
    { id: 'w9', greek: 'τέσσερα', english: 'four', pronunciation: 'tessera', category: 'numbers', difficulty: 'easy' },
    { id: 'w10', greek: 'πέντε', english: 'five', pronunciation: 'pente', category: 'numbers', difficulty: 'easy' },
    
    // Common words
    { id: 'w11', greek: 'ναι', english: 'yes', pronunciation: 'ne', category: 'common', difficulty: 'easy' },
    { id: 'w12', greek: 'όχι', english: 'no', pronunciation: 'ochi', category: 'common', difficulty: 'easy' },
    { id: 'w13', greek: 'νερό', english: 'water', pronunciation: 'nero', category: 'common', difficulty: 'easy' },
    { id: 'w14', greek: 'ψωμί', english: 'bread', pronunciation: 'psomi', category: 'common', difficulty: 'easy' },
    { id: 'w15', greek: 'σπίτι', english: 'house', pronunciation: 'spiti', category: 'common', difficulty: 'easy' },
    
    // Family
    { id: 'w16', greek: 'μητέρα', english: 'mother', pronunciation: 'mitera', category: 'family', difficulty: 'medium' },
    { id: 'w17', greek: 'πατέρας', english: 'father', pronunciation: 'pateras', category: 'family', difficulty: 'medium' },
    { id: 'w18', greek: 'αδελφός', english: 'brother', pronunciation: 'adelfos', category: 'family', difficulty: 'medium' },
    { id: 'w19', greek: 'αδελφή', english: 'sister', pronunciation: 'adelfi', category: 'family', difficulty: 'medium' },
    { id: 'w20', greek: 'οικογένεια', english: 'family', pronunciation: 'oikogeneia', category: 'family', difficulty: 'medium' },
  ])

  const sentences = ref<Sentence[]>([
    { id: 's1', greek: 'Γεια σου! Τι κάνεις;', english: 'Hello! How are you?', pronunciation: 'Yia sou! Ti kanis?', difficulty: 'easy', words: ['w1'] },
    { id: 's2', greek: 'Καλημέρα, θα ήθελα καφέ', english: 'Good morning, I would like coffee', pronunciation: 'Kalimera, tha ithela kafe', difficulty: 'medium', words: ['w2'] },
    { id: 's3', greek: 'Ευχαριστώ πολύ', english: 'Thank you very much', pronunciation: 'Efcharistó polí', difficulty: 'easy', words: ['w4'] },
    { id: 's4', greek: 'Πού είναι το σπίτι;', english: 'Where is the house?', pronunciation: 'Pou ine to spiti?', difficulty: 'medium', words: ['w15'] },
    { id: 's5', greek: 'Έχω δύο αδελφούς', english: 'I have two brothers', pronunciation: 'Echo dyo adelfous', difficulty: 'medium', words: ['w7', 'w18'] },
  ])

  const lessons = ref<Lesson[]>([
    {
      id: 'lesson1',
      title: 'Greek Greetings',
      description: 'Learn basic Greek greetings and polite expressions',
      category: 'basics',
      difficulty: 'beginner',
      words: vocabulary.value.filter(w => w.category === 'greetings'),
      sentences: [sentences.value[0], sentences.value[2]],
      xpReward: 50
    },
    {
      id: 'lesson2',
      title: 'Numbers 1-5',
      description: 'Master your first Greek numbers',
      category: 'basics',
      difficulty: 'beginner',
      words: vocabulary.value.filter(w => w.category === 'numbers').slice(0, 5),
      sentences: [sentences.value[4]],
      xpReward: 40
    },
    {
      id: 'lesson3',
      title: 'Common Words',
      description: 'Essential everyday Greek vocabulary',
      category: 'basics',
      difficulty: 'beginner',
      words: vocabulary.value.filter(w => w.category === 'common'),
      sentences: [sentences.value[3]],
      xpReward: 60
    },
    {
      id: 'lesson4',
      title: 'My Family',
      description: 'Learn to talk about your family in Greek',
      category: 'people',
      difficulty: 'intermediate',
      words: vocabulary.value.filter(w => w.category === 'family'),
      sentences: [sentences.value[4]],
      xpReward: 70
    }
  ])

  function startLesson(lessonId: string) {
    const lesson = lessons.value.find(l => l.id === lessonId)
    if (lesson) {
      currentLesson.value = lesson
      return lesson
    }
    return null
  }

  function completeLesson(lessonId: string, score: number) {
    const lesson = lessons.value.find(l => l.id === lessonId)
    if (lesson) {
      lesson.completed = true
      lesson.completedAt = new Date()
      lesson.score = score
      
      if (!completedLessons.value.includes(lessonId)) {
        completedLessons.value.push(lessonId)
      }
      
      // Mark words as learned
      lesson.words.forEach(word => {
        if (!word.learned) {
          word.learned = true
          word.masteryLevel = 1
          learnedWords.value.push(word)
        }
      })
      
      return lesson.xpReward
    }
    return 0
  }

  function updateWordMastery(wordId: string, correct: boolean) {
    const word = vocabulary.value.find(w => w.id === wordId)
    if (word) {
      if (!word.masteryLevel) word.masteryLevel = 0
      
      if (correct) {
        word.masteryLevel = Math.min(5, word.masteryLevel + 1)
        if (word.masteryLevel === 5 && !masteredWords.value.find(w => w.id === wordId)) {
          masteredWords.value.push(word)
        }
      } else {
        word.masteryLevel = Math.max(0, word.masteryLevel - 1)
      }
      
      return word.masteryLevel
    }
    return 0
  }

  function getWordsByCategory(category: string) {
    return vocabulary.value.filter(w => w.category === category)
  }

  function getRandomWords(count: number, difficulty?: 'easy' | 'medium' | 'hard') {
    let pool = vocabulary.value
    if (difficulty) {
      pool = pool.filter(w => w.difficulty === difficulty)
    }
    
    const shuffled = [...pool].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, count)
  }

  return {
    currentLesson,
    completedLessons,
    learnedWords,
    masteredWords,
    vocabulary,
    sentences,
    lessons,
    startLesson,
    completeLesson,
    updateWordMastery,
    getWordsByCategory,
    getRandomWords
  }
})