# Shaana's Epic Birthday Website 🎉

A heavily animated, interactive birthday celebration website built with Next.js featuring 5 fun mini-games, video wishes, points system, and a special gift reveal!

## Features

- 🎨 **Stunning Animations**: Smooth, vibrant animations throughout using Framer Motion
- 🎮 **5 Mini-Games**: Memory Match, Trivia Quiz, Jigsaw Puzzle, Speed Clicker, and Pattern Master
- 📹 **Video Carousel**: Swipeable video wishes with points rewards
- 🎁 **Points System**: Earn points by watching videos and playing games to unlock the final gift
- 🎵 **Music Player**: Spotify-style floating music player
- 🎂 **Floating Mascot**: Interactive birthday cake character that reacts to achievements
- 💾 **Progress Saving**: LocalStorage persistence - your progress is saved!

## Tech Stack

- **Next.js 15** - App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with custom animations
- **Framer Motion** - Advanced animations
- **React Confetti** - Celebration effects

## Getting Started

1. **Install dependencies**:
```bash
npm install
```

2. **Add your media files** (optional):
   - Videos: Place in `public/videos/` (video1.mp4, video2.mp4, video3.mp4)
   - Music: Place in `public/music/` (song1.mp3)
   - Puzzle image: Place in `public/puzzle/` (puzzle1.jpg)

3. **Run the development server**:
```bash
npm run dev
```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Customization

### Trivia Questions
Edit the questions in `app/components/games/TriviaQuiz.tsx` to personalize them about Shaana.

### Final Gift Message
Update the birthday message in `app/components/FinalGiftReveal.tsx` with your personal message.

### Points Threshold
Adjust the points needed to unlock the final gift in `app/lib/utils.ts` (POINTS.FINAL_GIFT_THRESHOLD).

## Deployment

Deploy to Vercel with one command:

```bash
npx vercel deploy
```

Or push to GitHub and connect with Vercel for automatic deployments.

## Structure

```
app/
├── components/
│   ├── Hero.tsx                 # Landing page
│   ├── VideoCarousel.tsx        # Video wishes
│   ├── GamesHub.tsx             # Games menu
│   ├── PointsDashboard.tsx      # Progress tracker
│   ├── FinalGiftReveal.tsx      # Gift reveal modal
│   ├── MusicPlayer.tsx          # Audio player
│   ├── FloatingMascot.tsx       # Party buddy
│   ├── games/
│   │   ├── MemoryMatch.tsx      # Emoji matching game
│   │   ├── TriviaQuiz.tsx       # Quiz game
│   │   ├── JigsawPuzzle.tsx     # Puzzle game
│   │   ├── SpeedClicker.tsx     # Target clicking game
│   │   └── PatternMaster.tsx    # Simon-says game
│   └── context/
│       └── GameContext.tsx      # Global state
├── lib/
│   ├── utils.ts                 # Utilities & points config
│   └── types.ts                 # TypeScript types
├── globals.css                  # Global styles
├── layout.tsx                   # Root layout
└── page.tsx                     # Main page
```

## Made with ❤️ for Shaana's Birthday!
