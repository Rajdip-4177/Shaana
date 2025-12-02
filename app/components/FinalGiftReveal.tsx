'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from './context/GameContext'
import { POINTS } from '@/app/lib/utils'
import { Gift, Sparkles } from 'lucide-react'
import Confetti from 'react-confetti'

export default function FinalGiftReveal() {
    const { gameState } = useGame()
    const [isOpen, setIsOpen] = useState(false)
    const [giftOpened, setGiftOpened] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)

    const canUnlock = gameState.totalPoints >= POINTS.FINAL_GIFT_THRESHOLD

    if (!canUnlock) return null

    const handleOpenGift = () => {
        setGiftOpened(true)
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 8000)
    }

    return (
        <>
            {/* Trigger Button (Floating) */}
            {!isOpen && (
                <motion.button
                    className="fixed bottom-24 right-8 bg-gradient-to-r from-hotpink via-electricpurple to-goldenyellow text-white p-6 rounded-full shadow-2xl z-50"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{
                        scale: 1,
                        rotate: 0,
                    }}
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(true)}
                    style={{
                        boxShadow: '0 0 40px rgba(255,20,147,0.8)',
                    }}
                >
                    <motion.div
                        animate={{
                            y: [0, -10, 0],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Gift size={48} />
                    </motion.div>
                </motion.button>
            )}

            {/* Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {showConfetti && <Confetti recycle={false} numberOfPieces={1000} />}

                        <motion.div
                            className="max-w-2xl w-full"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: "spring", stiffness: 100 }}
                        >
                            {!giftOpened ? (
                                /* Closed Gift */
                                <div className="text-center">
                                    <motion.h2
                                        className="text-4xl md:text-6xl font-fredoka font-bold text-white mb-4"
                                        animate={{ scale: [1, 1.08, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        🎉 You Reached 1500 Points! 🎉
                                    </motion.h2>

                                    <p className="text-lg md:text-2xl text-white/90 mb-6 font-quicksand max-w-2xl mx-auto">
                                        You played every game, watched every memory, and collected{' '}
                                        <span className="font-bold text-goldenyellow">{gameState.totalPoints} points</span>.
                                        That dedication is exactly why you&apos;re so special.
                                    </p>

                                    {/* Animated Gift Box */}
                                    <motion.div
                                        className="mb-10"
                                        animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <motion.div
                                            className="inline-block text-9xl"
                                            animate={{
                                                filter: [
                                                    'drop-shadow(0 0 20px rgba(255,20,147,1))',
                                                    'drop-shadow(0 0 40px rgba(157,0,255,1))',
                                                    'drop-shadow(0 0 20px rgba(0,217,255,1))',
                                                    'drop-shadow(0 0 40px rgba(255,215,0,1))',
                                                    'drop-shadow(0 0 20px rgba(255,20,147,1))',
                                                ],
                                            }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                        >
                                            🎁
                                        </motion.div>
                                    </motion.div>

                                    <motion.button
                                        className="btn-primary text-2xl md:text-3xl inline-flex items-center gap-4"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleOpenGift}
                                        animate={{
                                            boxShadow: [
                                                '0 0 20px rgba(255,20,147,0.5)',
                                                '0 0 60px rgba(255,20,147,1)',
                                                '0 0 20px rgba(255,20,147,0.5)',
                                            ],
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <Sparkles />
                                        Open Your Final Gift
                                    </motion.button>
                                </div>
                            ) : (
                                /* Opened Gift Content */
                                <div className="text-center p-6 md:p-10 bg-white/10 rounded-2xl backdrop-blur-lg border border-white/20">
                                    <motion.h2
                                        className="text-4xl md:text-6xl font-fredoka font-bold text-white mb-4"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        For My Dearest Shaana (and Shaan) 💖
                                    </motion.h2>
                                    <motion.p
                                        className="text-lg md:text-2xl text-white/90 mb-6 font-quicksand max-w-2xl mx-auto leading-relaxed"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        This whole adventure was my way of telling you something simple but huge:
                                        <span className="font-semibold text-goldenyellow"> you mean the world to me.</span>{' '}
                                        Every game, every little surprise, every silly animation was built with you in mind,
                                        because that&apos;s how much space you take up in my heart.
                                    </motion.p>
                                    <motion.p
                                        className="text-lg md:text-2xl text-white/90 mb-6 font-quicksand max-w-2xl mx-auto leading-relaxed"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 }}
                                    >
                                        I&apos;m incredibly proud of the person you are becoming—kind, creative, strong,
                                        and so full of light. I hope whenever you think of this little birthday world,
                                        you remember that you are{' '}
                                        <span className="font-semibold text-goldenyellow">deeply loved, always cheered for, and never alone.</span>
                                    </motion.p>
                                    <motion.p
                                        className="text-lg md:text-2xl text-white/90 mb-8 font-quicksand max-w-2xl mx-auto leading-relaxed"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.9 }}
                                    >
                                        Happy Birthday, Shaana and Shaan. 🎂✨
                                        Here&apos;s to many more adventures, more memories, and more reasons to celebrate you.
                                    </motion.p>
                                    <motion.div
                                        className="text-6xl md:text-8xl mb-6"
                                        animate={{ scale: [1, 1.08, 1], rotate: [0, 6, -6, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        🎉
                                    </motion.div>
                                    <motion.button
                                        className="btn-secondary mt-2"
                                        onClick={() => {
                                            setIsOpen(false);
                                            setGiftOpened(false);
                                        }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        Close
                                    </motion.button>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
