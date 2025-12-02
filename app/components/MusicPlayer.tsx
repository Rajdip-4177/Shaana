'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [volume, setVolume] = useState(0.5)
    const [isMuted, setIsMuted] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [isMinimized, setIsMinimized] = useState(false)
    const audioRef = useRef<HTMLAudioElement>(null)

    const handleTimeUpdate = () => {
        const audio = audioRef.current
        if (!audio) return
        setCurrentTime(audio.currentTime)
    }

    const handleLoadedMetadata = () => {
        const audio = audioRef.current
        if (!audio) return
        setDuration(audio.duration)
    }

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume
        }
    }, [volume, isMuted])

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause()
            } else {
                audioRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value)
        setCurrentTime(time)
        if (audioRef.current) {
            audioRef.current.currentTime = time
        }
    }

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value)
        setVolume(newVolume)
        setIsMuted(false)
    }

    const formatTime = (time: number) => {
        if (isNaN(time)) return '0:00'
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }

    return (
        <>
            <audio
                ref={audioRef}
                src="/music/music1.mp3"
                loop
                preload="metadata"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onError={() => console.log('Audio file not found')}
            />

            <motion.div
                className={`fixed bottom-0 left-0 right-0 z-40 glassmorphism border-t-2 border-white/20 ${isMinimized ? 'py-1.5' : 'py-3 sm:py-4'}`}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                style={{
                    background: 'rgba(157, 0, 255, 0.15)',
                    backdropFilter: 'blur(20px)',
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    {!isMinimized ? (
                        <>
                            <div className="hidden md:flex flex-col gap-4 md:flex-row md:items-center">
                                {/* Album Art (Rotating when playing) */}
                                <motion.div
                                    className="w-16 h-16 rounded-full bg-gradient-to-br from-hotpink to-electricpurple flex items-center justify-center text-3xl overflow-hidden flex-shrink-0"
                                    animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                                    transition={
                                        isPlaying
                                            ? { duration: 8, repeat: Infinity, ease: 'linear' }
                                            : {}
                                    }
                                >
                                    🎵
                                </motion.div>

                                {/* Main Controls */}
                                <div className="flex-1 w-full space-y-3">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <motion.button
                                            className="bg-hotpink text-white rounded-full p-3"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={togglePlay}
                                        >
                                            {isPlaying ? <Pause size={18} /> : <Play size={18} fill="white" />}
                                        </motion.button>

                                        <div>
                                            <p className="text-white font-quicksand font-bold leading-tight">
                                                Birthday Song
                                            </p>
                                            <div className="flex gap-1 mt-1">
                                                {Array.from({ length: 4 }).map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        className="w-1 bg-hotpink rounded-full"
                                                        animate={
                                                            isPlaying
                                                                ? { height: [8, 24, 8] }
                                                                : { height: 8 }
                                                        }
                                                        transition={{
                                                            duration: 0.8,
                                                            repeat: Infinity,
                                                            delay: i * 0.2,
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <motion.button
                                            className="ml-auto text-white/70 hover:text-white"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => setIsMinimized(true)}
                                        >
                                            ▼
                                        </motion.button>
                                    </div>

                                    {/* Progress */}
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-white/70 w-10 text-right">
                                            {formatTime(currentTime)}
                                        </span>
                                        <input
                                            type="range"
                                            min={0}
                                            max={isNaN(duration) ? 0 : duration}
                                            value={isNaN(currentTime) ? 0 : currentTime}
                                            onChange={handleSeek}
                                            className="flex-1 accent-hotpink"
                                        />
                                        <span className="text-xs text-white/70 w-10">
                                            {formatTime(duration)}
                                        </span>
                                    </div>
                                </div>

                                {/* Volume */}
                                <div className="flex items-center gap-3">
                                    <motion.button
                                        className="text-white"
                                        whileHover={{ scale: 1.1 }}
                                        onClick={() => setIsMuted(!isMuted)}
                                    >
                                        {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                    </motion.button>
                                    <input
                                        type="range"
                                        min={0}
                                        max={1}
                                        step={0.01}
                                        value={isMuted ? 0 : volume}
                                        onChange={handleVolumeChange}
                                        className="w-24 accent-hotpink"
                                    />
                                </div>
                            </div>

                            {/* Compact Mobile Layout */}
                            <div className="flex flex-col gap-2 md:hidden">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <motion.div
                                            className="w-10 h-10 rounded-full bg-gradient-to-br from-hotpink to-electricpurple flex items-center justify-center text-lg"
                                            animate={isPlaying ? { rotate: 360 } : {}}
                                            transition={
                                                isPlaying
                                                    ? { duration: 8, repeat: Infinity, ease: 'linear' }
                                                    : {}
                                            }
                                        >
                                            🎵
                                        </motion.div>
                                        <div>
                                            <p className="text-white font-quicksand text-sm leading-tight">
                                                Birthday Song
                                            </p>
                                            <p className="text-white/60 text-xs">Tap to listen</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <motion.button
                                            className="bg-hotpink text-white rounded-full p-2"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={togglePlay}
                                        >
                                            {isPlaying ? <Pause size={14} /> : <Play size={14} fill="white" />}
                                        </motion.button>
                                        <motion.button
                                            className="text-white/70 text-xs"
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => setIsMinimized(true)}
                                        >
                                            ▼
                                        </motion.button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-white/60 w-8 text-right">
                                        {formatTime(currentTime)}
                                    </span>
                                    <input
                                        type="range"
                                        min={0}
                                        max={isNaN(duration) ? 0 : duration}
                                        value={isNaN(currentTime) ? 0 : currentTime}
                                        onChange={handleSeek}
                                        className="flex-1 accent-hotpink h-1"
                                    />
                                    <span className="text-[10px] text-white/60 w-8">
                                        {formatTime(duration)}
                                    </span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <motion.div
                                    className="w-9 h-9 rounded-full bg-gradient-to-br from-hotpink to-electricpurple flex items-center justify-center text-lg"
                                    animate={isPlaying ? { rotate: 360 } : {}}
                                    transition={
                                        isPlaying ? { duration: 8, repeat: Infinity, ease: 'linear' } : {}
                                    }
                                >
                                    🎵
                                </motion.div>
                                <motion.button
                                    className="bg-hotpink text-white rounded-full p-2"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={togglePlay}
                                >
                                    {isPlaying ? <Pause size={14} /> : <Play size={14} fill="white" />}
                                </motion.button>
                            </div>
                            <motion.button
                                className="text-white/60 hover:text-white text-xs sm:text-sm"
                                whileHover={{ scale: 1.05 }}
                                onClick={() => setIsMinimized(false)}
                            >
                                ▲
                            </motion.button>
                        </div>
                    )}
                </div>
            </motion.div>
        </>
    )
}
