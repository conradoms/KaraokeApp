# 🎤 Karaoke Battle

A fun, real-time karaoke party game built with **React Native** & **Expo**. Generate random words, race to sing a song containing that word, and score points with friends!

## ✨ Features

- **🎲 Random Word Generator** — press the button to get a random word challenge
- **👥 Multiplayer** — supports any number of players or teams (2+)
- **🔄 Turn Rotation** — the app tracks whose turn it is to generate a word
- **🏆 Live Scoreboard** — tap +1 on whoever sings first to score a point
- **🌍 Multi-language** — word lists in Portuguese (BR) and English (US)
- **🧠 Anti-repetition** — remembers the last 30 words to keep things fresh
- **📖 Onboarding Tutorial** — first-time guide that can be dismissed and revisited

## 📱 Screenshots

<p align="center">
  <img src="screenshots/screenshot_1.jpeg" width="200" alt="Setup Screen" />
  <img src="screenshots/screenshot_2.jpeg" width="200" alt="Game Screen" />
  <img src="screenshots/screenshot_3.jpeg" width="200" alt="Word Generated" />
  <img src="screenshots/screenshot_4.jpeg" width="200" alt="Tutorial" />
</p>

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 54 |
| Icons | lucide-react-native |
| Persistence | @react-native-async-storage/async-storage |
| Build | EAS Build |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/go) app on your phone

### Installation

```bash
# Clone the repo
git clone https://github.com/conradoms/KaraokeApp.git
cd KaraokeApp

# Install dependencies
npm install

# Start the dev server
npx expo start --tunnel
```

Scan the QR code with Expo Go and you're ready to play! 🎉

### Building for Android

```bash
# Install EAS CLI (if not already installed)
npm install -g eas-cli

# Login to your Expo account
npx eas login

# Generate APK
npx eas build -p android --profile preview
```

## 🎮 How to Play

1. **Setup** — Add player/team names and choose a language (PT or EN).
2. **Generate** — The app shows whose turn it is. That person taps "Generate Word".
3. **Sing!** — A random word appears. Anyone who sings a song containing that word first wins the round.
4. **Score** — Tap the +1 button next to the winner's name.
5. **Repeat** — The turn rotates to the next player. Keep going until you're out of breath! 🎶

## 📂 Project Structure

```
KaraokeApp/
├── App.js                    # Entry point & navigation
├── src/
│   ├── components/
│   │   ├── ScoreBoard.js     # Dynamic scoreboard with +1 buttons
│   │   ├── TutorialModal.js  # Onboarding walkthrough
│   │   └── WordDisplay.js    # Word reveal animation
│   ├── data/
│   │   └── words.js          # Word lists (PT & EN)
│   └── screens/
│       ├── GameScreen.js     # Main game logic & UI
│       └── SetupScreen.js    # Player setup & language selection
├── assets/                   # Icons & splash screen
├── app.json                  # Expo configuration
└── eas.json                  # EAS Build profiles
```

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">Made with ❤️ and 🎤 for karaoke lovers everywhere</p>
