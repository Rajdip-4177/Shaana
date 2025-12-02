'use client'

import { motion } from 'framer-motion'
import { useGame } from './context/GameContext'
import { getLevelFromPoints, getLevelColor, POINTS } from '@/app/lib/utils'
import { Star } from 'lucide-react'

export default function PointsDashboard() {
    const { gameState } = useGame()
    const level = getLevelFromPoints(gameState.totalPoints)
    const levelColor = getLevelColor(level)
    const progress = (gameState.totalPoints / POINTS.FINAL_GIFT_THRESHOLD) * 100

    return (
        <motion.div
            className="sticky top-0 z-40 bg-gradient-to-r from-purple-900/95 via-pink-900/95 to-blue-900/95 backdrop-blur-md border-b-2 border-hotpink shadow-xl"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <div className="max-w-7xl mx-auto px-4 py-2">
                <div className="flex items-center justify-between gap-3">
                    {/* Level Badge - Compact */}
                    <motion.div
                        className={`bg-gradient-to-r ${levelColor} px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm flex-shrink-0`}
                        whileHover={{ scale: 1.05 }}
                    >
                        <Star className="text-white w-4 h-4 md:w-5 md:h-5" fill="white" />
                        <span className="text-white font-fredoka font-bold text-sm md:text-base">
                            {level}
                        </span>
                    </motion.div>

                    {/* Points & Progress - Compact */}
                    <div className="flex-1 max-w-xl w-full flex items-center gap-4">
                        <div className="flex-1">
                            <div className="flex justify-between text-white text-xs mb-1">
                                <span className="font-quicksand font-bold">Points</span>
                                <span className="font-fredoka font-bold text-goldenyellow">
                                    {gameState.totalPoints} / {POINTS.FINAL_GIFT_THRESHOLD}
                                </span>
                            </div>

                            {/* Progress Bar - Slim */}
                            <div className="h-3 bg-black/30 rounded-full overflow-hidden relative border border-white/10">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-hotpink via-electricpurple to-neonblue relative"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(progress, 100)}%` }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <motion.div
                                        className="absolute inset-0 bg-white/30"
                                        animate={{ x: ['-100%', '100%'] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                    />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
