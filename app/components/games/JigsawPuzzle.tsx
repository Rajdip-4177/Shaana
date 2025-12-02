'use client'

import { useState, useEffect, useRef, memo } from 'react'
import type { KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { POINTS, shuffleArray } from '@/app/lib/utils'
import { Sparkles } from 'lucide-react'
import Confetti from 'react-confetti'

const COLS = 4
const ROWS = 4
const TOTAL_TILES = COLS * ROWS

function createInitialOrder(): number[] {
    return Array.from({ length: TOTAL_TILES }, (_, i) => i)
}

function isSolved(order: number[]): boolean {
    return order.every((id, index) => id === index)
}

function calculateBackgroundPosition(tileId: number, cols: number, rows: number) {
    const row = Math.floor(tileId / cols)
    const col = tileId % cols

    const x = (col / (cols - 1)) * 100
    const y = (row / (rows - 1)) * 100

    return `${x}% ${y}%`
}

function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
}

function JigsawPuzzle() {
    const [order, setOrder] = useState<number[]>(() => shuffleArray(createInitialOrder()))
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
    const [focusedIndex, setFocusedIndex] = useState<number>(0)
    const [attempts, setAttempts] = useState(0)
    const [elapsedSeconds, setElapsedSeconds] = useState(0)
    const [bestTime, setBestTime] = useState<number | null>(null)
    const [isRunning, setIsRunning] = useState(true)
    const [showConfetti, setShowConfetti] = useState(false)
    const [showVictory, setShowVictory] = useState(false)
    const [showPointsPopup, setShowPointsPopup] = useState(false)

    const timerRef = useRef<NodeJS.Timeout | null>(null)
    const { addPoints, completeGame } = useGame()

    const solved = isSolved(order)
    const correctCount = order.filter((id, idx) => id === idx).length

    useEffect(() => {
        const stored = typeof window !== 'undefined'
            ? window.localStorage.getItem('familyJigsawBestTime')
            : null
        if (stored) {
            const parsed = parseInt(stored, 10)
            if (!isNaN(parsed)) {
                setBestTime(parsed)
            }
        }
    }, [])

    useEffect(() => {
        if (isRunning && !solved) {
            timerRef.current = setInterval(() => {
                setElapsedSeconds(prev => prev + 1)
            }, 1000)
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
        }
    }, [isRunning, solved])

    useEffect(() => {
        if (solved) {
            setIsRunning(false)
            if (timerRef.current) clearInterval(timerRef.current)

            addPoints(POINTS.PUZZLE_COMPLETE, 'Family Jigsaw Complete')
            completeGame('jigsawPuzzle', POINTS.PUZZLE_COMPLETE)

            setShowConfetti(true)
            setShowVictory(true)
            setShowPointsPopup(true)

            setTimeout(() => setShowConfetti(false), 5000)
            setTimeout(() => setShowPointsPopup(false), 3000)

            if (bestTime === null || elapsedSeconds < bestTime) {
                setBestTime(elapsedSeconds)
                if (typeof window !== 'undefined') {
                    window.localStorage.setItem('familyJigsawBestTime', String(elapsedSeconds))
                }
            }
        }
    }, [solved])

    const resetGame = () => {
        const newOrder = shuffleArray(createInitialOrder())
        setOrder(newOrder)
        setSelectedIndex(null)
        setFocusedIndex(0)
        setAttempts(0)
        setElapsedSeconds(0)
        setIsRunning(true)
        setShowVictory(false)
        setShowPointsPopup(false)
        if (timerRef.current) clearInterval(timerRef.current)
    }

    const handleSelect = (index: number) => {
        if (solved) return

        if (selectedIndex === null) {
            setSelectedIndex(index)
            setFocusedIndex(index)
        } else if (selectedIndex === index) {
            setSelectedIndex(null)
        } else {
            setOrder(prev => {
                const next = [...prev]
                const temp = next[selectedIndex]
                next[selectedIndex] = next[index]
                next[index] = temp
                return next
            })
            setAttempts(prev => prev + 1)
            setSelectedIndex(null)
            setFocusedIndex(index)
        }
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (solved) return

        const col = focusedIndex % COLS
        const row = Math.floor(focusedIndex / COLS)

        switch (event.key) {
            case 'ArrowRight':
                event.preventDefault()
                setFocusedIndex((focusedIndex + 1) % TOTAL_TILES)
                break
            case 'ArrowLeft':
                event.preventDefault()
                setFocusedIndex((focusedIndex - 1 + TOTAL_TILES) % TOTAL_TILES)
                break
            case 'ArrowDown':
                event.preventDefault()
                setFocusedIndex(((row + 1) % ROWS) * COLS + col)
                break
            case 'ArrowUp':
                event.preventDefault()
                setFocusedIndex(((row - 1 + ROWS) % ROWS) * COLS + col)
                break
            case 'Enter':
            case ' ':
                event.preventDefault()
                handleSelect(focusedIndex)
                break
        }
    }

    return (
        <section
            id="jigsawPuzzle"
            className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden"
            aria-label="Family photo jigsaw puzzle"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-black opacity-50" />

            {showConfetti && <Confetti recycle={false} numberOfPieces={600} />}

            {showPointsPopup && (
                <motion.div
                    className="fixed inset-x-0 top-24 flex justify-center z-50 pointer-events-none"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                >
                    <motion.div
                        className="bg-goldenyellow text-purple-900 font-fredoka font-bold px-6 py-3 rounded-full shadow-2xl text-xl"
                        animate={{ y: [-5, 0, -5] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        +{POINTS.PUZZLE_COMPLETE} Points!
                    </motion.div>
                </motion.div>
            )}

            <div className="relative z-10 w-full max-w-5xl">
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h2 className="text-4xl md:text-6xl font-fredoka font-bold text-white mb-3">
                        🧩 Family Jigsaw 🧩
                    </h2>
                    <p className="text-white/80 font-quicksand max-w-2xl mx-auto">
                        Rebuild the family photo! Tap or click to select a piece, then tap another to swap them.
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-10 items-start lg:items-stretch">
                    <motion.div
                        className="flex-1 flex flex-col items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="mb-4 flex flex-wrap items-center justify-center gap-4 text-sm md:text-base text-white/90 font-quicksand">
                            <span className="bg-white/10 rounded-full px-4 py-1">
                                ⏱ Time: <span className="font-bold">{formatTime(elapsedSeconds)}</span>
                            </span>
                            <span className="bg-white/10 rounded-full px-4 py-1">
                                🔁 Attempts: <span className="font-bold">{attempts}</span>
                            </span>
                            <span className="bg-white/10 rounded-full px-4 py-1">
                                ✅ Correct: <span className="font-bold">{correctCount}</span> / {TOTAL_TILES}
                            </span>
                            {bestTime !== null && (
                                <span className="bg-goldenyellow/20 rounded-full px-4 py-1">
                                    🏆 Best: <span className="font-bold">{formatTime(bestTime)}</span>
                                </span>
                            )}
                        </div>

                        <motion.div
                            className="relative mx-auto w-[90vw] max-w-xl"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                        >
                            <motion.div
                                className="p-1 rounded-3xl bg-gradient-to-r from-hotpink via-electricpurple to-neonblue shadow-2xl"
                                animate={solved ? { boxShadow: '0 0 40px rgba(255,20,147,0.9)' } : {}}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.div
                                    className="grid grid-cols-4 gap-1.5 md:gap-2 bg-black/40 rounded-3xl p-2 md:p-3"
                                    role="grid"
                                    aria-label="Jigsaw puzzle grid"
                                    tabIndex={0}
                                    onKeyDown={handleKeyDown}
                                >
                                    {order.map((tileId, index) => {
                                        const isSelected = selectedIndex === index
                                        const isCorrect = tileId === index
                                        const isFocused = focusedIndex === index

                                        return (
                                            <motion.button
                                                key={tileId}
                                                type="button"
                                                role="gridcell"
                                                aria-label={`Puzzle piece ${tileId + 1} ${isCorrect ? '(correct position)' : ''}`}
                                                aria-pressed={isSelected}
                                                className={`relative aspect-square rounded-xl overflow-hidden shadow-lg focus:outline-none
                                                    ${isSelected ? 'ring-4 ring-hotpink ring-offset-2 ring-offset-black' : 'ring-0'}
                                                    ${isFocused ? 'outline-none focus-visible:ring-2 focus-visible:ring-white' : ''}
                                                `}
                                                onClick={() => handleSelect(index)}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{
                                                    duration: 0.3,
                                                    delay: (tileId % COLS) * 0.04 + Math.floor(tileId / COLS) * 0.04,
                                                }}
                                                style={{
                                                    backgroundImage: "url('/Family%20PIC/familypic.jpg')",
                                                    backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                                                    backgroundPosition: calculateBackgroundPosition(tileId, COLS, ROWS),
                                                }}
                                            >
                                                <motion.div
                                                    className="absolute inset-0 rounded-xl"
                                                    animate={{
                                                        scale: isSelected ? 1.05 : 1,
                                                        boxShadow: isSelected
                                                            ? '0 0 30px rgba(255,20,147,0.9)'
                                                            : isCorrect
                                                                ? '0 0 20px rgba(0,255,127,0.6)'
                                                                : '0 10px 20px rgba(0,0,0,0.6)',
                                                    }}
                                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                                />

                                                {isCorrect && (
                                                    <motion.div
                                                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                                                        initial={{ opacity: 0, scale: 0.5 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <Sparkles className="text-limegreen drop-shadow-[0_0_15px_rgba(0,255,127,0.9)]" />
                                                    </motion.div>
                                                )}
                                            </motion.button>
                                        )
                                    })}
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="w-full lg:w-80 space-y-6 text-white/90 font-quicksand"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-md border border-white/10">
                            <h3 className="text-xl font-fredoka mb-2">How to Play</h3>
                            <ul className="space-y-1 text-sm list-disc list-inside">
                                <li>Tap/click one piece, then another to swap them.</li>
                                <li>Use arrow keys and Enter/Space to play with the keyboard.</li>
                                <li>Recreate the original family photo to win!</li>
                            </ul>
                        </div>

                        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-md border border-white/10">
                            <h3 className="text-xl font-fredoka mb-2">Accessibility</h3>
                            <p className="text-sm">
                                This puzzle supports keyboard navigation, focus outlines, and descriptive labels so everyone can enjoy the game.
                            </p>
                        </div>

                        <motion.button
                            type="button"
                            onClick={resetGame}
                            className="w-full btn-primary text-lg mt-2"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            {solved ? '🎉 Play Again' : '🔄 Shuffle & Restart'}
                        </motion.button>
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {showVictory && (
                    <motion.div
                        className="fixed inset-0 bg-black/80 flex items-center justify-center z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-gradient-to-br from-hotpink via-electricpurple to-neonblue p-10 rounded-3xl text-center max-w-md mx-4"
                            initial={{ scale: 0.7, rotate: -10, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 180, damping: 15 }}
                        >
                            <h3 className="text-5xl font-fredoka font-bold text-white mb-4">
                                🎉 Puzzle Complete! 🎉
                            </h3>
                            <p className="text-xl text-white mb-2">
                                You rebuilt the family photo!
                            </p>
                            <p className="text-lg text-goldenyellow font-bold mb-4">
                                +{POINTS.PUZZLE_COMPLETE} Points
                            </p>
                            <p className="text-sm text-white/90 mb-6 space-y-1">
                                <span className="block">Time: <strong>{formatTime(elapsedSeconds)}</strong></span>
                                <span className="block">Attempts: <strong>{attempts}</strong></span>
                                {bestTime !== null && (
                                    <span className="block">Best: <strong>{formatTime(bestTime)}</strong></span>
                                )}
                            </p>
                            <motion.button
                                type="button"
                                onClick={() => setShowVictory(false)}
                                className="bg-white text-electricpurple font-bold py-3 px-8 rounded-full text-lg"
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Continue
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default memo(JigsawPuzzle)
