'use client'

import { useState, useEffect, useRef, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { POINTS } from '@/app/lib/utils'
import Confetti from 'react-confetti'

const buttons = [
    { id: 0, color: '#FF0000', name: 'Red', sound: 261.63 },
    { id: 1, color: '#0000FF', name: 'Blue', sound: 329.63 },
    { id: 2, color: '#00FF00', name: 'Green', sound: 392.00 },
    { id: 3, color: '#FFFF00', name: 'Yellow', sound: 523.25 },
]

function PatternMaster() {
    const [sequence, setSequence] = useState<number[]>([])
    const [playerSequence, setPlayerSequence] = useState<number[]>([])
    const [isPlaying, setIsPlaying] = useState(false)
    const [isPlayerTurn, setIsPlayerTurn] = useState(false)
    const [level, setLevel] = useState(0)
    const [score, setScore] = useState(0)
    const [lives, setLives] = useState(3)
    const [gameOver, setGameOver] = useState(false)
    const [gameStarted, setGameStarted] = useState(false)
    const [activeButton, setActiveButton] = useState<number | null>(null)
    const [showConfetti, setShowConfetti] = useState(false)
    const { addPoints, completeGame } = useGame()

    // Reuse a single AudioContext to avoid creating new ones
    const audioContextRef = useRef<AudioContext | null>(null)

    useEffect(() => {
        // Initialize AudioContext only once
        if (typeof window !== 'undefined' && !audioContextRef.current) {
            try {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
            } catch (e) {
                console.log('Audio not supported')
            }
        }

        // Cleanup on unmount
        return () => {
            if (audioContextRef.current) {
                audioContextRef.current.close()
            }
        }
    }, [])

    const playSound = (frequency: number) => {
        if (!audioContextRef.current) return

        try {
            const oscillator = audioContextRef.current.createOscillator()
            const gainNode = audioContextRef.current.createGain()

            oscillator.connect(gainNode)
            gainNode.connect(audioContextRef.current.destination)

            oscillator.frequency.value = frequency
            oscillator.type = 'sine'

            gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime)
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.3)

            oscillator.start(audioContextRef.current.currentTime)
            oscillator.stop(audioContextRef.current.currentTime + 0.3)
        } catch (e) {
            console.log('Audio playback error')
        }
    }

    const startGame = () => {
        setGameStarted(true)
        setSequence([])
        setPlayerSequence([])
        setLevel(0)
        setScore(0)
        setLives(3)
        setGameOver(false)
        setShowConfetti(false)
        setTimeout(() => nextLevel([]), 1000)
    }

    const nextLevel = (currentSequence: number[]) => {
        const newButton = Math.floor(Math.random() * 4)
        const extraButton = Math.floor(Math.random() * 4)
        const newSequence = currentSequence.length < 3
            ? [...currentSequence, newButton]
            : [...currentSequence, newButton, extraButton]
        setSequence(newSequence)
        setPlayerSequence([])
        setLevel(newSequence.length)
        playSequence(newSequence)
    }

    const playSequence = async (seq: number[]) => {
        setIsPlaying(true)
        setIsPlayerTurn(false)

        for (let i = 0; i < seq.length; i++) {
            const baseDelay = seq.length > 6 ? 220 : seq.length > 3 ? 300 : 380
            await new Promise(resolve => setTimeout(resolve, baseDelay))
            setActiveButton(seq[i])
            playSound(buttons[seq[i]].sound)
            await new Promise(resolve => setTimeout(resolve, baseDelay))
            setActiveButton(null)
        }

        setIsPlaying(false)
        setIsPlayerTurn(true)
    }

    const handleButtonClick = (buttonId: number) => {
        if (!isPlayerTurn || isPlaying) return

        setActiveButton(buttonId)
        playSound(buttons[buttonId].sound)
        setTimeout(() => setActiveButton(null), 200)

        const newPlayerSequence = [...playerSequence, buttonId]
        setPlayerSequence(newPlayerSequence)

        // Check if correct
        if (buttonId !== sequence[newPlayerSequence.length - 1]) {
            // Wrong!
            setLives(prev => {
                const newLives = prev - 1
                if (newLives <= 0) {
                    endGame()
                } else {
                    setTimeout(() => {
                        setPlayerSequence([])
                        playSequence(sequence)
                    }, 1000)
                }
                return newLives
            })
        } else if (newPlayerSequence.length === sequence.length) {
            // Completed level!
            const points = POINTS.PATTERN_LEVEL * level
            setScore(prev => prev + points)
            addPoints(points, `Level ${level} Complete!`)
            setIsPlayerTurn(false)
            setTimeout(() => nextLevel(sequence), 1000)
        }
    }

    const endGame = () => {
        setGameOver(true)
        setIsPlayerTurn(false)
        if (score > 0) {
            completeGame('patternMaster', score)
            setShowConfetti(true)
            setTimeout(() => setShowConfetti(false), 5000)
        }
    }

    return (
        <section id="patternMaster" className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 opacity-30" />

            {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

            <div className="relative z-10 max-w-2xl w-full">
                {!gameStarted && !gameOver ? (
                    /* Start Screen */
                    <motion.div
                        className="text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-fredoka font-bold text-white mb-8">
                            🎯 Pattern Master 🎯
                        </h2>
                        <p className="text-2xl text-white/80 mb-8 max-w-lg mx-auto">
                            Watch the pattern, then repeat it! Each level adds one more button to remember.
                        </p>
                        <motion.button
                            className="btn-primary text-2xl"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={startGame}
                        >
                            Start Game! 🎮
                        </motion.button>
                    </motion.div>
                ) : gameOver ? (
                    /* Game Over Screen */
                    <motion.div
                        className="bg-gradient-to-br from-hotpink via-electricpurple to-neonblue p-12 rounded-3xl text-center"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <h2 className="text-6xl font-fredoka font-bold text-white mb-6">
                            {level > 5 ? '🎉 Impressive!' : '👏 Good Try!'}
                        </h2>
                        <p className="text-3xl text-white mb-2">
                            Level Reached
                        </p>
                        <p className="text-7xl font-bold text-goldenyellow mb-4">
                            {level}
                        </p>
                        <p className="text-2xl text-white mb-8">
                            Score: {score} points
                        </p>
                        <motion.button
                            className="bg-white text-electricpurple font-bold py-4 px-10 rounded-full text-xl"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={startGame}
                        >
                            Play Again! 🎮
                        </motion.button>
                    </motion.div>
                ) : (
                    /* Game Screen */
                    <>
                        {/* Stats */}
                        <div className="flex justify-between items-center mb-8">
                            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full">
                                <span className="text-white text-2xl font-bold">Level {level}</span>
                            </div>

                            <div className="flex gap-2">
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={i < lives ? { scale: [1, 1.2, 1] } : {}}
                                        transition={{ duration: 0.6, repeat: Infinity }}
                                    >
                                        <span className={`text-4xl ${i < lives ? '' : 'opacity-30'}`}>
                                            ❤️
                                        </span>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full">
                                <span className="text-white text-2xl font-bold">{score} pts</span>
                            </div>
                        </div>

                        {/* Status */}
                        <div className="text-center mb-8">
                            <AnimatePresence mode="wait">
                                {isPlaying ? (
                                    <motion.p
                                        key="watching"
                                        className="text-3xl text-white font-quicksand"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                    >
                                        👀 Watch the pattern...
                                    </motion.p>
                                ) : isPlayerTurn ? (
                                    <motion.p
                                        key="your-turn"
                                        className="text-3xl text-goldenyellow font-quicksand"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                    >
                                        ✨ Your turn! Repeat the pattern
                                    </motion.p>
                                ) : (
                                    <motion.p
                                        key="ready"
                                        className="text-3xl text-white/60 font-quicksand"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                    >
                                        Get ready...
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Game Buttons */}
                        <div className="grid grid-cols-2 gap-6">
                            {buttons.map((button) => (
                                <motion.button
                                    key={button.id}
                                    className="aspect-square rounded-3xl shadow-2xl relative overflow-hidden"
                                    style={{
                                        backgroundColor: button.color,
                                        opacity: activeButton === button.id ? 1 : 0.6,
                                    }}
                                    onClick={() => handleButtonClick(button.id)}
                                    whileHover={isPlayerTurn ? { scale: 1.05 } : {}}
                                    whileTap={isPlayerTurn ? { scale: 0.95 } : {}}
                                    animate={activeButton === button.id ? {
                                        boxShadow: `0 0 60px ${button.color}`,
                                        scale: 1.1,
                                    } : {
                                        boxShadow: `0 0 20px ${button.color}`,
                                        scale: 1,
                                    }}
                                    transition={{ duration: 0.2 }}
                                    disabled={!isPlayerTurn || isPlaying}
                                >
                                    <span className="text-white text-4xl font-bold opacity-0">
                                        {button.name}
                                    </span>
                                </motion.button>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

export default memo(PatternMaster)
