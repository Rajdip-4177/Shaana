'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Hero() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const title = "Happy Birthday Shaana and Shaan!"
    const titleWords = title.split(' ')

    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        })
    }

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-hotpink via-electricpurple to-neonblue opacity-90 animate-gradient-shift"
                style={{ backgroundSize: '200% 200%' }} />

            {/* Floating Balloons */}
            {mounted && (
                <>
                    <motion.div
                        className="absolute left-[10%] top-[20%] text-8xl"
                        animate={{
                            y: [0, -30, 0],
                            rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        🎈
                    </motion.div>

                    <motion.div
                        className="absolute right-[15%] top-[30%] text-7xl"
                        animate={{
                            y: [0, -40, 0],
                            rotate: [0, -5, 5, 0],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.5,
                        }}
                    >
                        🎈
                    </motion.div>

                    <motion.div
                        className="absolute left-[20%] bottom-[25%] text-6xl"
                        animate={{
                            y: [0, -25, 0],
                            rotate: [0, 8, -8, 0],
                        }}
                        transition={{
                            duration: 4.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1,
                        }}
                    >
                        🎈
                    </motion.div>

                    <motion.div
                        className="absolute right-[25%] bottom-[20%] text-7xl"
                        animate={{
                            y: [0, -35, 0],
                            rotate: [0, -8, 8, 0],
                        }}
                        transition={{
                            duration: 4.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.8,
                        }}
                    >
                        🎈
                    </motion.div>
                </>
            )}

            {/* Falling Confetti Elements */}
            {mounted && Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-4xl"
                    initial={{
                        x: `${Math.random() * 100}vw`,
                        y: -50,
                        rotate: 0,
                    }}
                    animate={{
                        y: '110vh',
                        rotate: 360,
                    }}
                    transition={{
                        duration: 5 + Math.random() * 3,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "linear",
                    }}
                    style={{ opacity: 0.6 }}
                >
                    {['🎊', '🎉', '✨', '⭐', '💫'][i % 5]}
                </motion.div>
            ))}

            {/* Sparkle Effects */}
            {mounted && Array.from({ length: 10 }).map((_, i) => (
                <motion.div
                    key={`sparkle-${i}`}
                    className="absolute"
                    style={{
                        left: `${15 + Math.random() * 70}%`,
                        top: `${15 + Math.random() * 70}%`,
                    }}
                    animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeInOut",
                    }}
                >
                    <Sparkles className="text-goldenyellow" size={24} />
                </motion.div>
            ))}

            {/* Rotating Birthday Cake */}
            <motion.div
                className="absolute top-[15%] left-1/2 -translate-x-1/2 text-9xl"
                animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    rotate: {
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    },
                    scale: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                }}
            >
                🎂
            </motion.div>

            {/* Main Content */}
            <div className="relative z-10 text-center px-6">
                {/* Animated Title */}
                <div className="mb-8">
                    {titleWords.map((word, wordIndex) => (
                        <motion.div
                            key={wordIndex}
                            className="inline-block mr-4 mb-4"
                            initial={{ opacity: 0, y: 50, scale: 0 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                delay: wordIndex * 0.2,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 200,
                            }}
                        >
                            {word.split('').map((letter, letterIndex) => (
                                <motion.span
                                    key={letterIndex}
                                    className="inline-block text-5xl md:text-7xl lg:text-8xl font-fredoka font-bold text-white"
                                    style={{
                                        textShadow: '0 0 20px rgba(255,20,147,0.8), 0 0 40px rgba(157,0,255,0.6)',
                                    }}
                                    animate={{
                                        y: [0, -10, 0],
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        delay: letterIndex * 0.05,
                                        ease: "easeInOut",
                                    }}
                                    whileHover={{
                                        scale: 1.2,
                                        color: '#FFD700',
                                        transition: { duration: 0.2 },
                                    }}
                                >
                                    {letter}
                                </motion.span>
                            ))}
                        </motion.div>
                    ))}
                </div>

                {/* Typewriter Subtitle */}
                <motion.p
                    className="text-2xl md:text-3xl font-quicksand text-white mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    style={{
                        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                    }}
                >
                    A Birthday Adventure Awaits You! ✨
                </motion.p>

                {/* CTA Button */}
                <motion.button
                    className="btn-primary text-xl md:text-2xl font-bold relative overflow-hidden group"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: 2,
                        duration: 0.5,
                        type: "spring",
                        stiffness: 200,
                    }}
                    whileHover={{
                        scale: 1.1,
                        boxShadow: '0 0 40px rgba(255,20,147,1)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToContent}
                >
                    <span className="relative z-10 flex items-center gap-3">
                        Begin Your Adventure!
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            🎁
                        </motion.span>
                    </span>

                    {/* Ripple effect overlay */}
                    <motion.div
                        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                        initial={false}
                    />
                </motion.button>

            </div>
        </section>
    )
}
