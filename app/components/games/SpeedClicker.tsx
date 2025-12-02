'use client'

import { useState, useEffect, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { POINTS } from '@/app/lib/utils'
import Confetti from 'react-confetti'

interface Target {
    id: number
    x: number
    y: number
    color: string
}

const colors = ['#FF1493', '#9D00FF', '#00D9FF', '#FFD700', '#00FF00', '#FF4500']

function SpeedClicker() {
    const [targets, setTargets] = useState<Target[]>([])
    const [score, setScore] = useState(0)
    const [timeLeft, setTimeLeft] = useState(30)
    const [gameStarted, setGameStarted] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [multiplier, setMultiplier] = useState(1)
    const [showConfetti, setShowConfetti] = useState(false)
    const { addPoints, completeGame } = useGame()

    const spawnTarget = useCallback(() => {
        const newTarget: Target = {
            id: Date.now(),
            x: Math.random() * 80 + 10, // Keep within 10-90%
            y: Math.random() * 80 + 10,
            color: colors[Math.floor(Math.random() * colors.length)],
        }
        setTargets(prev => [...prev, newTarget])

        // Remove target after 2 seconds if not clicked
        setTimeout(() => {
            setTargets(prev => prev.filter(t => t.id !== newTarget.id))
        }, 2000)
    }, [])

    useEffect(() => {
        if (!gameStarted || gameOver) return

        const spawner = setInterval(() => {
            spawnTarget()
        }, 800)

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    endGame()
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => {
            clearInterval(spawner)
            clearInterval(timer)
        }
    }, [gameStarted, gameOver, spawnTarget])

    useEffect(() => {
        // Update multiplier based on score
        if (score > 100) setMultiplier(3)
        else if (score > 50) setMultiplier(2)
        else setMultiplier(1)
    }, [score])

    const handleTargetClick = (targetId: number) => {
        setTargets(prev => prev.filter(t => t.id !== targetId))
        const points = POINTS.SPEED_CLICK * multiplier
        setScore(prev => prev + points)
        addPoints(points, `x${multiplier} Speed!`)
    }

    const startGame = () => {
        setGameStarted(true)
        setGameOver(false)
        setScore(0)
        setTimeLeft(30)
        setTargets([])
        setMultiplier(1)
        setShowConfetti(false)
    }

    const endGame = () => {
        setGameOver(true)
        setGameStarted(false)
        const bonus = score > 100 ? POINTS.SPEED_CLICK_BONUS : 0
        if (bonus > 0) {
            addPoints(bonus, 'High Score Bonus!')
        }
        if (score > 0) {
            completeGame('speedClicker', score + bonus)
            setShowConfetti(true)
            setTimeout(() => setShowConfetti(false), 5000)
        }
    }

    return (
        <section id="speedClicker" className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-900 via-orange-800 to-red-900 opacity-30" />

            {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

            <div className="relative z-10 max-w-6xl w-full h-[600px]">
                {!gameStarted && !gameOver ? (
                    /* Start Screen */
                    <motion.div
                        className="flex flex-col items-center justify-center h-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-fredoka font-bold text-white mb-8">
                            ⚡ Speed Clicker ⚡
                        </h2>
                        <p className="text-2xl text-white/80 mb-8 text-center max-w-md">
                            Click the targets as fast as you can! Build your multiplier for bonus points!
                        </p>
                        <motion.button
                            className="btn-primary text-2xl"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={startGame}
                        >
                            Start Game! 🎯
                        </motion.button>
                    </motion.div>
                ) : gameOver ? (
                    /* Game Over Screen */
                    <motion.div
                        className="flex flex-col items-center justify-center h-full"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <div className="bg-gradient-to-br from-hotpink via-electricpurple to-neonblue p-12 rounded-3xl text-center">
                            <h2 className="text-6xl font-fredoka font-bold text-white mb-6">
                                {score > 100 ? '🔥 Amazing!' : '👏 Nice Work!'}
                            </h2>
                            <p className="text-3xl text-white mb-2">
                                Final Score
                            </p>
                            <p className="text-7xl font-bold text-goldenyellow mb-8">
                                {score}
                            </p>
                            {score > 100 && (
                                <p className="text-2xl text-white mb-6">
                                    🎉 High Score Bonus: +{POINTS.SPEED_CLICK_BONUS} pts!
                                </p>
                            )}
                            <motion.button
                                className="bg-white text-electricpurple font-bold py-4 px-10 rounded-full text-xl"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={startGame}
                            >
                                Play Again! 🎮
                            </motion.button>
                        </div>
                    </motion.div>
                ) : (
                    /* Game Screen */
                    <>
                        {/* HUD */}
                        <div className="flex justify-between items-center mb-8">
                            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full">
                                <span className="text-white text-2xl font-bold">Score: {score}</span>
                            </div>

                            {multiplier > 1 && (
                                <motion.div
                                    className="bg-goldenyellow px-6 py-3 rounded-full"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                >
                                    <span className="text-black text-2xl font-bold">x{multiplier} SPEED!</span>
                                </motion.div>
                            )}

                            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full">
                                <span className="text-white text-2xl font-bold">{timeLeft}s</span>
                            </div>
                        </div>

                        {/* Game Area */}
                        <div className="relative bg-white/5 rounded-3xl border-4 border-white/20 h-[500px] overflow-hidden">
                            <AnimatePresence>
                                {targets.map(target => (
                                    <motion.div
                                        key={target.id}
                                        className="absolute w-20 h-20 rounded-full cursor-pointer shadow-2xl flex items-center justify-center text-white font-bold text-2xl"
                                        style={{
                                            left: `${target.x}%`,
                                            top: `${target.y}%`,
                                            backgroundColor: target.color,
                                            boxShadow: `0 0 30px ${target.color}`,
                                        }}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        whileHover={{ scale: 1.2 }}
                                        onClick={() => handleTargetClick(target.id)}
                                    >
                                        🎯
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {timeLeft <= 5 && (
                                <motion.div
                                    className="absolute inset-0 border-8 border-red-500 rounded-3xl pointer-events-none"
                                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                />
                            )}
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

export default memo(SpeedClicker)

