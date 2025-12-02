import Hero from './components/Hero'
import VideoCarousel from './components/VideoCarousel'
import GamesHub from './components/GamesHub'
import MemoryMatch from './components/games/MemoryMatch'
import TriviaQuiz from './components/games/TriviaQuiz'
import JigsawPuzzle from './components/games/JigsawPuzzle'
import SpeedClicker from './components/games/SpeedClicker'
import PatternMaster from './components/games/PatternMaster'
import PointsDashboard from './components/PointsDashboard'
import FinalGiftReveal from './components/FinalGiftReveal'
import MusicPlayer from './components/MusicPlayer'
import FloatingMascot from './components/FloatingMascot'

export default function Home() {
    return (
        <main className="min-h-screen">
            {/* Sticky Points Dashboard */}
            <PointsDashboard />

            {/* Main Content */}
            <Hero />
            <VideoCarousel />
            <GamesHub />

            {/* Mini Games */}
            <MemoryMatch />
            <TriviaQuiz />
            <JigsawPuzzle />
            <SpeedClicker />
            <PatternMaster />

            {/* Floating Elements */}
            <FinalGiftReveal />
            <MusicPlayer />
            <FloatingMascot />
        </main>
    )
}
