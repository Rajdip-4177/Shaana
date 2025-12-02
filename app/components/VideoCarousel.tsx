'use client'

import { useState, useRef, useEffect, memo } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'
import { useGame } from './context/GameContext'

// Order here must match the files you drop into `/public/video`
const videoSources = ['video1.mp4', 'video2.mp4']
const videoCaptions = [
    'Tap to play your first surprise!',
    'Final video — enjoy the big moment!',
]

const videos = videoSources.map((file, index) => ({
    id: index + 1,
    title: `Video ${index + 1}`,
    caption: videoCaptions[index] ?? 'Enjoy the show!',
    src: `/video/${file}`,
}))

function VideoCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)
    const { gameState, watchVideo } = useGame()

    const currentVideo = videos[currentIndex]

    useEffect(() => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.play().catch(e => console.log('Autoplay prevented'))
            } else {
                videoRef.current.pause()
            }
        }
    }, [isPlaying, currentIndex])

    const handleNext = () => {
        setIsPlaying(false)
        setCurrentIndex((prev) => (prev + 1) % videos.length)
    }

    const handlePrevious = () => {
        setIsPlaying(false)
        setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length)
    }

    const togglePlay = () => {
        setIsPlaying(!isPlaying)
        if (!isPlaying) {
            watchVideo(currentVideo.id)
        }
    }

    const handleSwipe = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x < -80) {
            handleNext()
        } else if (info.offset.x > 80) {
            handlePrevious()
        }
    }

    return (
        <section id="memories" className="py-20 px-6 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900 to-black opacity-90" />

            <div className="relative z-10 w-full max-w-5xl">
                <motion.h2
                    className="text-4xl md:text-6xl font-fredoka font-bold text-white text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    🎬 Our Memories 🎬
                </motion.h2>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        className="relative bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
                        style={{ aspectRatio: '9 / 16' }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragEnd={handleSwipe}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.5 }}
                    >
                        <video
                            ref={videoRef}
                            src={currentVideo.src}
                            className="w-full h-full object-cover"
                            onEnded={() => setIsPlaying(false)}
                            playsInline
                        />

                        {/* Play/Pause Overlay */}
                        {!isPlaying && (
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
                                onClick={togglePlay}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <motion.div
                                    className="bg-hotpink rounded-full p-8"
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    animate={{
                                        boxShadow: [
                                            '0 0 20px rgba(255,20,147,0.5)',
                                            '0 0 40px rgba(255,20,147,1)',
                                            '0 0 20px rgba(255,20,147,0.5)',
                                        ],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <Play className="text-white" size={48} fill="white" />
                                </motion.div>
                            </motion.div>
                        )}

                        {/* Controls Overlay (when playing) */}
                        {isPlaying && (
                            <motion.div
                                className="absolute bottom-4 right-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <motion.button
                                    className="bg-black/60 rounded-full p-3 backdrop-blur-sm"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={togglePlay}
                                >
                                    <Pause className="text-white" size={24} />
                                </motion.button>
                            </motion.div>
                        )}

                        {/* Watched Badge */}
                        {gameState.videosWatched.includes(currentVideo.id) && (
                            <motion.div
                                className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200 }}
                            >
                                ✓ Watched
                            </motion.div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Caption */}
                <motion.div
                    className="mt-6 text-center"
                    key={`caption-${currentIndex}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <h3 className="text-2xl md:text-3xl font-quicksand font-bold text-white mb-2">
                        {currentVideo.title}
                    </h3>
                    <p className="text-lg text-white/80">
                        {currentVideo.caption}
                    </p>
                </motion.div>

                {/* Navigation Controls */}
                <div className="flex items-center justify-center gap-8 mt-12">
                    <motion.button
                        className="bg-hotpink text-white rounded-full p-4 shadow-lg"
                        whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(255,20,147,0.8)' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handlePrevious}
                    >
                        <ChevronLeft size={32} />
                    </motion.button>

                    {/* Dots Indicator */}
                    <div className="flex gap-3">
                        {videos.map((video, index) => (
                            <motion.button
                                key={video.id}
                                className={`rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-hotpink w-4 h-4'
                                    : 'bg-white/30 w-3 h-3'
                                    }`}
                                onClick={() => {
                                    setIsPlaying(false)
                                    setCurrentIndex(index)
                                }}
                                whileHover={{ scale: 1.3 }}
                                animate={
                                    gameState.videosWatched.includes(video.id)
                                        ? { boxShadow: '0 0 10px rgba(0,255,0,0.8)' }
                                        : {}
                                }
                            >
                                {gameState.videosWatched.includes(video.id) && (
                                    <span className="text-green-400 text-xs">✓</span>
                                )}
                            </motion.button>
                        ))}
                    </div>

                    <motion.button
                        className="bg-hotpink text-white rounded-full p-4 shadow-lg"
                        whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(255,20,147,0.8)' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNext}
                    >
                        <ChevronRight size={32} />
                    </motion.button>
                </div>

                {/* Swipe Hint */}
                <motion.div
                    className="mt-8 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1 }}
                >
                    <p className="text-white/60 text-sm flex items-center justify-center gap-2">
                        <motion.span
                            animate={{ x: [0, 10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            👆
                        </motion.span>
                        Swipe or click arrows to navigate
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default memo(VideoCarousel)
