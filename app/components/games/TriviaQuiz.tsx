'use client'

import { useState, useEffect, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { POINTS } from '@/app/lib/utils'
import { TriviaQuestion } from '@/app/lib/types'
import { Heart, Clock } from 'lucide-react'
import Confetti from 'react-confetti'

const triviaQuestions: TriviaQuestion[] = [
    {
        question: "What do you think I think your favorite color is?",
        options: ['Blue', 'Pink', 'Purple', 'Green'],
        correctAnswer: 1, // I think it's Pink
    },
    {
        question: "What do you think I think your favorite food is?",
        options: ['Pizza', 'Pasta', 'Biriyani', 'Burgers'],
        correctAnswer: 0, // I think it's Pizza
    },
    {
        question: "What do you think I think you love doing the most?",
        options: ['Reading', 'Gaming', 'Drawing', 'Dancing'],
        correctAnswer: 2, // I think it's Drawing
    },
    {
        question: "What do you think I think your dream destination is?",
        options: ['Paris', 'Tokyo', 'New York', 'London'],
        correctAnswer: 0, // I think it's Paris
    },
    {
        question: "What do you think I think your favorite season is?",
        options: ['Spring', 'Summer', 'Fall', 'Winter'],
        correctAnswer: 1, // I think it's Summer
    },
    {
        question: "What do you think I think your favorite animal is?",
        options: ['Cat', 'Dog', 'Rabbit', 'Bird'],
        correctAnswer: 1, // I think it's Dog
    },
    {
        question: "What do you think I think your favorite subject is?",
        options: ["Math's", 'Science', 'Art', 'English'],
        correctAnswer: 0, // I think it's Math's
    },
    {
        question: "What do you think I think your favorite type of music is?",
        options: ['Pop', 'Rock', 'K-Pop', 'Classical'],
        correctAnswer: 0, // I think it's Pop
    },
]

function TriviaQuiz() {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
    const [lives, setLives] = useState(3)
    const [score, setScore] = useState(0)
    const [timeLeft, setTimeLeft] = useState(10)
    const [gameOver, setGameOver] = useState(false)
    const [showResult, setShowResult] = useState(false)
    const [isCorrect, setIsCorrect] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)
    const { addPoints, completeGame } = useGame()

    useEffect(() => {
        if (gameOver || showResult) return

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    handleTimeout()
                    return 10
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [currentQuestion, gameOver, showResult])

    const handleTimeout = () => {
        setLives(prev => {
            const newLives = prev - 1
            if (newLives <= 0) {
                endGame()
            } else {
                nextQuestion()
            }
            return newLives
        })
    }

    const handleAnswer = (answerIndex: number) => {
        if (selectedAnswer !== null) return

        setSelectedAnswer(answerIndex)
        const correct = answerIndex === triviaQuestions[currentQuestion].correctAnswer
        setIsCorrect(correct)
        setShowResult(true)

        if (correct) {
            const speedBonus = timeLeft > 5 ? POINTS.TRIVIA_SPEED_BONUS : 0
            const totalPoints = POINTS.TRIVIA_CORRECT + speedBonus
            setScore(prev => prev + totalPoints)
            addPoints(totalPoints, speedBonus > 0 ? 'Quick Answer!' : 'Correct Answer')
        } else {
            setLives(prev => prev - 1)
        }

        setTimeout(() => {
            if (correct && currentQuestion === triviaQuestions.length - 1) {
                endGame()
            } else if (!correct && lives - 1 <= 0) {
                endGame()
            } else {
                nextQuestion()
            }
        }, 1500)
    }

    const nextQuestion = () => {
        setShowResult(false)
        setSelectedAnswer(null)
        setTimeLeft(10)
        if (currentQuestion < triviaQuestions.length - 1) {
            setCurrentQuestion(prev => prev + 1)
        } else {
            endGame()
        }
    }

    const endGame = () => {
        setGameOver(true)
        if (score > 0) {
            completeGame('triviaQuiz', score)
            setShowConfetti(true)
            setTimeout(() => setShowConfetti(false), 5000)
        }
    }

    const resetGame = () => {
        setCurrentQuestion(0)
        setSelectedAnswer(null)
        setLives(3)
        setScore(0)
        setTimeLeft(10)
        setGameOver(false)
        setShowResult(false)
        setShowConfetti(false)
    }

    const question = triviaQuestions[currentQuestion]

    return (
        <section id="triviaQuiz" className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 opacity-30" />

            {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

            <div className="relative z-10 max-w-3xl w-full">
                {!gameOver ? (
                    <>
                        {/* Stats Bar */}
                        <motion.div
                            className="flex justify-between items-center mb-8"
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {/* Lives */}
                            <div className="flex gap-2">
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={i < lives ? {
                                            scale: [1, 1.2, 1],
                                        } : {}}
                                        transition={{ duration: 0.6, repeat: Infinity }}
                                    >
                                        <Heart
                                            className={i < lives ? 'text-red-500 fill-red-500' : 'text-gray-500'}
                                            size={32}
                                        />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Timer */}
                            <div className="relative w-20 h-20">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        stroke="rgba(255,255,255,0.2)"
                                        strokeWidth="8"
                                        fill="none"
                                    />
                                    <motion.circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        stroke="#FFD700"
                                        strokeWidth="8"
                                        fill="none"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 1 }}
                                        animate={{ pathLength: timeLeft / 10 }}
                                        transition={{ duration: 0.5 }}
                                        style={{
                                            strokeDasharray: '226',
                                            strokeDashoffset: 0,
                                        }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">{timeLeft}</span>
                                </div>
                            </div>

                            {/* Score */}
                            <div className="text-white text-2xl font-bold bg-goldenyellow/20 px-6 py-3 rounded-full">
                                {score} pts
                            </div>
                        </motion.div>

                        {/* Question Card */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentQuestion}
                                className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 border-4 border-electricpurple"
                                initial={{ opacity: 0, x: 100, scale: 0.8 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -100, scale: 0.8 }}
                                transition={{ duration: 0.5 }}
                            >
                                <p className="text-sm text-white/60 mb-4 font-quicksand">
                                    Question {currentQuestion + 1} of {triviaQuestions.length}
                                </p>
                                <h3 className="text-3xl md:text-4xl font-fredoka font-bold text-white mb-4 text-balance">
                                    What Do You Think I Think About You?
                                </h3>
                                <p className="text-base md:text-lg text-white/80 font-quicksand mb-6">
                                    Each question is about what I believe about you. Your mission: guess my assumption, not the real-life answer.
                                </p>
                                <p className="text-xl md:text-2xl font-fredoka text-white mb-6">
                                    {question.question}
                                </p>

                                {/* Options */}
                                <div className="space-y-4">
                                    {question.options.map((option, index) => {
                                        const isSelected = selectedAnswer === index
                                        const isCorrectAnswer = index === question.correctAnswer
                                        const showCorrect = showResult && isCorrectAnswer
                                        const showWrong = showResult && isSelected && !isCorrect

                                        return (
                                            <motion.button
                                                key={index}
                                                className={`w-full p-4 rounded-2xl font-quicksand font-bold text-lg transition-all ${showCorrect
                                                    ? 'bg-green-500 text-white'
                                                    : showWrong
                                                        ? 'bg-red-500 text-white'
                                                        : 'bg-white/20 text-white hover:bg-white/30'
                                                    }`}
                                                onClick={() => handleAnswer(index)}
                                                whileHover={!showResult ? { scale: 1.02, x: 10 } : {}}
                                                whileTap={!showResult ? { scale: 0.98 } : {}}
                                                animate={showWrong ? {
                                                    x: [-10, 10, -10, 10, 0],
                                                } : showCorrect ? {
                                                    scale: [1, 1.05, 1],
                                                } : {}}
                                                transition={{ duration: 0.5 }}
                                                disabled={selectedAnswer !== null}
                                            >
                                                <span className="flex items-center justify-between">
                                                    <span>{option}</span>
                                                    {showCorrect && <span className="text-2xl">✓</span>}
                                                    {showWrong && <span className="text-2xl">✗</span>}
                                                </span>
                                            </motion.button>
                                        )
                                    })}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Speed Bonus Indicator */}
                        {timeLeft > 5 && !showResult && (
                            <motion.div
                                className="text-center text-goldenyellow font-bold"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                ⚡ Speed Bonus Available! +{POINTS.TRIVIA_SPEED_BONUS} pts
                            </motion.div>
                        )}
                    </>
                ) : (
                    /* Game Over Screen */
                    <motion.div
                        className="bg-gradient-to-br from-hotpink via-electricpurple to-neonblue p-12 rounded-3xl text-center"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <h2 className="text-6xl font-fredoka font-bold text-white mb-6">
                            {score > 100 ? '🎉 Awesome!' : '👏 Nice Try!'}
                        </h2>
                        <p className="text-3xl text-white mb-2">
                            Final Score
                        </p>
                        <p className="text-6xl font-bold text-goldenyellow mb-8">
                            {score} pts
                        </p>
                        <motion.button
                            className="bg-white text-electricpurple font-bold py-4 px-10 rounded-full text-xl"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={resetGame}
                        >
                            Play Again! 🎮
                        </motion.button>
                    </motion.div>
                )}
            </div>
        </section>
    )
}

export default memo(TriviaQuiz)
