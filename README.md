# Learn with Purps 🌟

A mobile-first, playful Greek language learning application built with Vue.js and Tailwind CSS.

## Features

### 🎮 Interactive Learning Games
- **Word Match**: Match Greek words with their English meanings
- **Sentence Builder**: Construct Greek sentences word by word
- More games coming soon!

### 📚 Structured Lessons
- Progressive difficulty levels
- Categories: Greetings, Numbers, Common Words, Family
- Interactive word cards with pronunciation

### 🎯 Goal Tracking
- Daily, weekly, and monthly XP goals
- Word learning targets
- Practice time tracking
- Streak counter

### 🏆 Achievement System
- Unlock achievements as you progress
- Track your learning milestones
- Visual progress indicators

### 🗣️ Voice Features
- Greek pronunciation for all words and sentences
- Audio feedback for correct/incorrect answers
- Speech synthesis support

### 📱 Mobile-First Design
- Fully responsive interface
- Touch-friendly interactions
- Dark mode theme
- Playful animations

## Tech Stack

- **Vue.js 3** - Progressive JavaScript framework
- **Tailwind CSS** - Utility-first CSS framework
- **Pinia** - State management
- **Vue Router** - Single page application routing
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Web Speech API** - Voice synthesis

## Getting Started

### Prerequisites
- Node.js 20.19.0 or higher
- pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/learn-with-purps.git
cd learn-with-purps
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
pnpm build
```

The built files will be in the `dist` directory.

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm test:unit` - Run unit tests
- `pnpm lint` - Lint and fix files
- `pnpm format` - Format code with Prettier
- `pnpm type-check` - Run TypeScript type checking

## Project Structure

```
src/
├── assets/          # CSS and static assets
├── components/      # Reusable Vue components
│   ├── auth/       # Authentication components
│   ├── dashboard/  # Dashboard components
│   └── games/      # Game components
├── services/       # External services (voice, etc.)
├── stores/         # Pinia stores
│   ├── user.ts    # User state and authentication
│   └── lessons.ts # Lessons and vocabulary data
├── views/          # Page components
├── router/         # Vue Router configuration
├── App.vue         # Root component
└── main.ts         # Application entry point
```

## Features in Detail

### Authentication System
- Simple login/signup flow
- Guest mode for trying the app
- Persistent user sessions

### Learning System
- 20+ Greek words and phrases included
- Pronunciation guides for each word
- Example sentences
- Progressive difficulty

### Gamification
- XP (experience points) system
- Level progression
- Daily streaks
- Achievement badges
- Combo multipliers in games

### Voice Feedback
- Greek pronunciation using Web Speech API
- Audio feedback for correct/incorrect answers
- Optional voice recognition (browser-dependent)

## Future Enhancements

- [ ] More vocabulary and lessons
- [ ] Pronunciation practice with voice recognition
- [ ] Memory card matching game
- [ ] Offline support with PWA
- [ ] Social features and leaderboards
- [ ] More languages
- [ ] Spaced repetition algorithm
- [ ] Custom lesson creation

## License

MIT License

---

Made with 💜 for language learners everywhere!
