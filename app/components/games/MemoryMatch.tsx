'use client'

import { useState, useEffect, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { POINTS, shuffleArray } from '@/app/lib/utils'
import { MemoryCard as MemoryCardType } from '@/app/lib/types'
import Confetti from 'react-confetti'

const emojis = ['🎂', '🎁', '🎉', '🎈', '🎊', '🎀', '🍰', '🎵']

function MemoryMatch() {
    const [cards, setCards] = useState<MemoryCardType[]>([])
    const [flippedCards, setFlippedCards] = useState<number[]>([])
    const [matchedPairs, setMatchedPairs] = useState<number>(0)
    const [moves, setMoves] = useState<number>(0)
    const [gameComplete, setGameComplete] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)
    const { addPoints, completeGame } = useGame()

    useEffect(() => {
        initializeGame()
    }, [])

    const initializeGame = () => {
        const pairs = [...emojis, ...emojis]
        const shuffled = shuffleArray(pairs)
        const newCards = shuffled.map((emoji, index) => ({
            id: index,
            emoji,
            isFlipped: false,
            isMatched: false,
        }))
        setCards(newCards)
        setFlippedCards([])
        setMatchedPairs(0)
        setMoves(0)
        setGameComplete(false)
        setShowConfetti(false)
    }

    const handleCardClick = (cardId: number) => {
        if (flippedCards.length === 2) return
        if (cards[cardId].isMatched || cards[cardId].isFlipped) return
        if (flippedCards.includes(cardId)) return

        const newFlipped = [...flippedCards, cardId]
        setFlippedCards(newFlipped)

        setCards(prev => prev.map(card =>
            card.id === cardId ? { ...card, isFlipped: true } : card
        ))

        if (newFlipped.length === 2) {
            setMoves(m => m + 1)
            const [first, second] = newFlipped

            if (cards[first].emoji === cards[second].emoji) {
                // Match!
                setTimeout(() => {
                    setCards(prev => prev.map(card =>
                        card.id === first || card.id === second
                            ? { ...card, isMatched: true }
                            : card
                    ))
                    setMatchedPairs(p => {
                        const newPairs = p + 1
                        if (newPairs === 8) {
                            // Game complete!
                            const isPerfect = moves === 7 // 8 pairs in 8 moves
                            const totalPoints = POINTS.MEMORY_MATCH_PAIR * 8 + (isPerfect ? POINTS.MEMORY_MATCH_PERFECT : 0)
                            addPoints(totalPoints, 'Memory Match')
                            completeGame('memoryMatch', totalPoints)
                            setGameComplete(true)
                            setShowConfetti(true)
                            setTimeout(() => setShowConfetti(false), 5000)
                        }
                        return newPairs
                    })
                    setFlippedCards([])
                    addPoints(POINTS.MEMORY_MATCH_PAIR, 'Match Found')
                }, 500)
            } else {
                // No match
                setTimeout(() => {
                    setCards(prev => prev.map(card =>
                        card.id === first || card.id === second
                            ? { ...card, isFlipped: false }
                            : card
                    ))
                    setFlippedCards([])
                }, 1000)
            }
        }
    }

    return (
        <section id="memoryMatch" className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-900 via-rose-800 to-red-900 opacity-30" />

            {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

            <div className="relative z-10 max-w-4xl w-full">
                {/* Title & Score */}
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h2 className="text-4xl md:text-6xl font-fredoka font-bold text-white mb-4">
                        🧠 Memory Match 🧠
                    </h2>
                    <div className="flex justify-center gap-8 text-white text-xl font-quicksand">
                        <div>Moves: <span className="font-bold text-goldenyellow">{moves}</span></div>
                        <div>Matches: <span className="font-bold text-green-400">{matchedPairs}/8</span></div>
                    </div>
                </motion.div>

                {/* Game Grid */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <motion.div
                                className={`aspect-square rounded-2xl cursor-pointer relative ${card.isMatched ? 'opacity-50' : ''
                                    }`}
                                onClick={() => handleCardClick(card.id)}
                                whileHover={{ scale: card.isMatched ? 1 : 1.05 }}
                                whileTap={{ scale: card.isMatched ? 1 : 0.95 }}
                            >
                                <motion.div
                                    className="w-full h-full relative"
                                    initial={false}
                                    animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                                    transition={{ duration: 0.6, type: "spring" }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {/* Card Back */}
                                    <div
                                        className="absolute inset-0 bg-gradient-to-br from-hotpink to-electricpurple rounded-2xl flex items-center justify-center shadow-lg"
                                        style={{
                                            backfaceVisibility: 'hidden',
                                        }}
                                    >
                                        <span className="text-6xl">❓</span>
                                    </div>

                                    {/* Card Front */}
                                    <div
                                        className={`absolute inset-0 rounded-2xl flex items-center justify-center shadow-lg ${card.isMatched
                                            ? 'bg-green-500 glow-pink'
                                            : 'bg-white'
                                            }`}
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)',
                                        }}
                                    >
                                        <motion.span
                                            className="text-6xl md:text-7xl"
                                            animate={card.isMatched ? {
                                                scale: [1, 1.2, 1],
                                                rotate: [0, 10, -10, 0],
                                            } : {}}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {card.emoji}
                                        </motion.span>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Reset Button */}
                <div className="text-center">
                    <motion.button
                        className="btn-primary text-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={initializeGame}
                    >
                        {gameComplete ? '🎉 Play Again!' : '🔄 Reset Game'}
                    </motion.button>
                </div>

                {/* Victory Modal */}
                <AnimatePresence>
                    {gameComplete && (
                        <motion.div
                            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="bg-gradient-to-br from-hotpink via-electricpurple to-neonblue p-8 rounded-3xl text-center max-w-md"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: 180 }}
                                transition={{ type: "spring", stiffness: 200 }}
                            >
                                <h3 className="text-5xl font-fredoka font-bold text-white mb-4">
                                    🎊 Amazing! 🎊
                                </h3>
                                <p className="text-2xl text-white mb-2">
                                    You completed the game in {moves} moves!
                                </p>
                                {moves === 8 && (
                                    <p className="text-xl text-goldenyellow font-bold mb-4">
                                        🌟 Perfect Score! +100 Bonus Points! 🌟
                                    </p>
                                )}
                                <motion.button
                                    className="bg-white text-electricpurple font-bold py-3 px-8 rounded-full mt-4"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setGameComplete(false)}
                                >
                                    Continue
                                </motion.button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}

export default memo(MemoryMatch)
