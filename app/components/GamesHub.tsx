'use client'

import { motion } from 'framer-motion'
import { Trophy, Brain, Puzzle, Zap, Target } from 'lucide-react'

const games = [
    {
        id: 'memoryMatch',
        title: 'Memory Match',
        description: 'Find matching emoji pairs!',
        icon: Brain,
        points: 550,
        difficulty: 'Easy',
        stars: 2,
        color: 'from-pink-500 to-rose-500',
    },
    {
        id: 'triviaQuiz',
        title: 'Trivia Quiz',
        description: 'How well do you know yourself?',
        icon: Trophy,
        points: 250,
        difficulty: 'Medium',
        stars: 3,
        color: 'from-purple-500 to-indigo-500',
    },
    {
        id: 'jigsawPuzzle',
        title: 'Jigsaw Puzzle',
        description: 'Complete the picture!',
        icon: Puzzle,
        points: 150,
        difficulty: 'Medium',
        stars: 3,
        color: 'from-blue-500 to-cyan-500',
    },
    {
        id: 'speedClicker',
        title: 'Speed Clicker',
        description: 'Click targets as fast as you can!',
        icon: Zap,
        points: 300,
        difficulty: 'Easy',
        stars: 2,
        color: 'from-yellow-500 to-orange-500',
    },
    {
        id: 'patternMaster',
        title: 'Pattern Master',
        description: 'Remember and repeat the sequence!',
        icon: Target,
        points: 400,
        difficulty: 'Hard',
        stars: 4,
        color: 'from-green-500 to-emerald-500',
    },
]

export default function GamesHub() {
    const scrollToGame = (gameId: string) => {
        const element = document.getElementById(gameId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }

    return (
        <section id="games-hub" className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 opacity-40" />

            <div className="relative z-10 max-w-7xl w-full">
                {/* Title */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl md:text-7xl font-fredoka font-bold text-white mb-4">
                        🎮 Play & Earn Points! 🎮
                    </h2>
                    <p className="text-xl md:text-2xl text-white/80 font-quicksand">
                        Complete fun games to unlock your final surprise!
                    </p>
                </motion.div>

                {/* Games Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {games.map((game, index) => {
                        const Icon = game.icon

                        return (
                            <motion.div
                                key={game.id}
                                initial={{ opacity: 0, y: 50, rotate: -5 }}
                                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.1,
                                    duration: 0.5,
                                    type: "spring",
                                    stiffness: 100,
                                }}
                            >
                                <motion.div
                                    className={`card-game cursor-pointer relative overflow-hidden h-full`}
                                    whileHover={{
                                        scale: 1.05,
                                        rotate: 2,
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => scrollToGame(game.id)}
                                >
                                    {/* Gradient Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-20`} />

                                    {/* Content */}
                                    <div className="relative z-10">
                                        {/* Icon */}
                                        <motion.div
                                            className={`bg-gradient-to-br ${game.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.6 }}
                                        >
                                            <Icon className="text-white" size={40} />
                                        </motion.div>

                                        {/* Title */}
                                        <h3 className="text-3xl font-fredoka font-bold text-white mb-2">
                                            {game.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-white/70 mb-4 font-quicksand">
                                            {game.description}
                                        </p>

                                        {/* Difficulty */}
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="text-white/60 text-sm font-medium">Difficulty:</span>
                                            <div className="flex gap-1">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <span
                                                        key={i}
                                                        className={`text-lg ${i < game.stars ? 'text-goldenyellow' : 'text-white/20'
                                                            }`}
                                                    >
                                                        ⭐
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Points Badge */}
                                        <motion.div
                                            className={`bg-gradient-to-r ${game.color} text-white px-6 py-3 rounded-full inline-flex items-center gap-2 font-bold text-lg shadow-lg`}
                                            whileHover={{
                                                scale: 1.1,
                                                boxShadow: '0 0 30px rgba(255,215,0,0.6)',
                                            }}
                                        >
                                            <Trophy size={20} />
                                            +{game.points} Points
                                        </motion.div>

                                        {/* Play Hint */}
                                        <motion.div
                                            className="mt-4 text-white/50 text-sm font-medium"
                                            animate={{ opacity: [0.5, 1, 0.5] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            Click to play →
                                        </motion.div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
