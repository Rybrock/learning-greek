declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition
    webkitSpeechRecognition: new () => SpeechRecognition
  }
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  lang: string
  start(): void
  stop(): void
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string
}

interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult
  length: number
}

interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative
  isFinal: boolean
  length: number
}

interface SpeechRecognitionAlternative {
  transcript: string
  confidence: number
}

export class VoiceService {
  private synthesis: SpeechSynthesis
  private recognition: SpeechRecognition | null = null
  private voices: SpeechSynthesisVoice[] = []
  private greekVoice: SpeechSynthesisVoice | null = null
  
  constructor() {
    this.synthesis = window.speechSynthesis
    
    // Initialize speech recognition if available
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognitionAPI) {
      this.recognition = new SpeechRecognitionAPI()
      this.recognition.continuous = false
      this.recognition.interimResults = false
      this.recognition.maxAlternatives = 1
      this.recognition.lang = 'el-GR' // Greek language
    }
    
    // Load voices
    this.loadVoices()
    
    // Handle voice loading on Chrome
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = () => this.loadVoices()
    }
  }
  
  private loadVoices() {
    this.voices = this.synthesis.getVoices()
    
    // Try to find a Greek voice
    this.greekVoice = this.voices.find(voice => 
      voice.lang.startsWith('el') || voice.lang === 'el-GR'
    ) || null
    
    // Fallback to any available voice if no Greek voice found
    if (!this.greekVoice && this.voices.length > 0) {
      this.greekVoice = this.voices[0]
    }
  }
  
  speak(text: string, lang: 'el' | 'en' = 'el', rate: number = 0.9): Promise<void> {
    return new Promise((resolve, reject) => {
      // Cancel any ongoing speech
      this.synthesis.cancel()
      
      const utterance = new SpeechSynthesisUtterance(text)
      
      if (lang === 'el' && this.greekVoice) {
        utterance.voice = this.greekVoice
        utterance.lang = 'el-GR'
      } else {
        utterance.lang = lang === 'el' ? 'el-GR' : 'en-GB'
      }
      
      utterance.rate = rate
      utterance.pitch = 1
      utterance.volume = 1
      
      utterance.onend = () => resolve()
      utterance.onerror = (event) => reject(event)
      
      this.synthesis.speak(utterance)
    })
  }
  
  async speakWithHighlight(
    text: string, 
    wordCallback?: (word: string, index: number) => void
  ): Promise<void> {
    const words = text.split(' ')
    
    for (let i = 0; i < words.length; i++) {
      if (wordCallback) {
        wordCallback(words[i], i)
      }
      await this.speak(words[i], 'el', 1.0)
      await this.delay(200) // Small pause between words
    }
  }
  
  startListening(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Speech recognition not supported'))
        return
      }
      
      this.recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript
        resolve(transcript)
      }
      
      this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        reject(new Error(`Speech recognition error: ${event.error}`))
      }
      
      this.recognition.start()
    })
  }
  
  stopListening() {
    if (this.recognition) {
      this.recognition.stop()
    }
  }
  
  playSuccessSound() {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBwUs')
    audio.volume = 0.3
    audio.play()
  }
  
  playErrorSound() {
    const audio = new Audio('data:audio/wav;base64,UklGRhwGAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YfgFAAD//////////v/+//7//v/+//7//v/+//7///////8AAPz//v/8//z//P/8//v/+//7//v/+//7//v/+//7//v/')
    audio.volume = 0.3
    audio.play()
  }
  
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

export const voiceService = new VoiceService()