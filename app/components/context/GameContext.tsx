'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo, useRef } from 'react'
import { GameState } from '@/app/lib/types'
import { POINTS, ACHIEVEMENTS } from '@/app/lib/utils'

interface GameContextType {
    gameState: GameState
    addPoints: (points: number, source?: string) => void
    watchVideo: (videoId: number) => void
    completeGame: (gameId: string, score: number) => void
    unlockAchievement: (achievementId: string) => void
    resetProgress: () => void
}

const defaultGameState: GameState = {
    totalPoints: 0,
    videosWatched: [],
    gamesCompleted: [],
    achievements: [],
    gameScores: {},
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: ReactNode }) {
    const [gameState, setGameState] = useState<GameState>(defaultGameState)
    const [showPointsPopup, setShowPointsPopup] = useState<{ points: number; source: string } | null>(null)
    const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('shaana_birthday_progress')
        if (saved) {
            try {
                setGameState(JSON.parse(saved))
            } catch (e) {
                console.error('Failed to load saved progress:', e)
            }
        }
    }, [])

    // Debounced save to localStorage - only save after 300ms of no changes
    useEffect(() => {
        if (saveTimeoutRef.current) {
            clearTimeout(saveTimeoutRef.current)
        }

        saveTimeoutRef.current = setTimeout(() => {
            localStorage.setItem('shaana_birthday_progress', JSON.stringify(gameState))
        }, 300)

        return () => {
            if (saveTimeoutRef.current) {
                clearTimeout(saveTimeoutRef.current)
            }
        }
    }, [gameState])

    const addPoints = useCallback((points: number, source: string = 'game') => {
        setGameState((prev: GameState) => {
            const newTotal = prev.totalPoints + points

            // Check for achievement unlocks
            const newAchievements = [...prev.achievements]
            Object.values(ACHIEVEMENTS).forEach(achievement => {
                if (newTotal >= achievement.threshold && !newAchievements.includes(achievement.id)) {
                    newAchievements.push(achievement.id)
                }
            })

            return {
                ...prev,
                totalPoints: newTotal,
                achievements: newAchievements,
            }
        })

        // Show popup
        setShowPointsPopup({ points, source })
        setTimeout(() => setShowPointsPopup(null), 2000)
    }, [])

    const watchVideo = useCallback((videoId: number) => {
        setGameState((prev: GameState) => {
            if (prev.videosWatched.includes(videoId)) {
                return prev
            }

            const newState = {
                ...prev,
                videosWatched: [...prev.videosWatched, videoId],
            }

            return newState
        })

        addPoints(POINTS.VIDEO_WATCHED, `Video ${videoId}`)
    }, [addPoints])

    const completeGame = useCallback((gameId: string, score: number) => {
        setGameState((prev: GameState) => ({
            ...prev,
            gamesCompleted: prev.gamesCompleted.includes(gameId)
                ? prev.gamesCompleted
                : [...prev.gamesCompleted, gameId],
            gameScores: {
                ...prev.gameScores,
                [gameId]: Math.max(prev.gameScores[gameId as keyof typeof prev.gameScores] || 0, score),
            },
        }))
    }, [])

    const unlockAchievement = useCallback((achievementId: string) => {
        setGameState((prev: GameState) => {
            if (prev.achievements.includes(achievementId)) {
                return prev
            }
            return {
                ...prev,
                achievements: [...prev.achievements, achievementId],
            }
        })
    }, [])

    const resetProgress = useCallback(() => {
        setGameState(defaultGameState)
        localStorage.removeItem('shaana_birthday_progress')
    }, [])

    const contextValue = useMemo(() => ({
        gameState,
        addPoints,
        watchVideo,
        completeGame,
        unlockAchievement,
        resetProgress,
    }), [gameState, addPoints, watchVideo, completeGame, unlockAchievement, resetProgress])

    return (
        <GameContext.Provider value={contextValue}>
            {children}

            {/* Points Popup Animation */}
            {showPointsPopup && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
                    <div className="bg-gradient-to-r from-hotpink via-electricpurple to-neonblue text-white px-8 py-4 rounded-full shadow-2xl glow-pink animate-bounce-in">
                        <p className="text-2xl font-bold">
                            +{showPointsPopup.points} Points! 🎉
                        </p>
                        {showPointsPopup.source && (
                            <p className="text-sm opacity-90">{showPointsPopup.source}</p>
                        )}
                    </div>
                </div>
            )}
        </GameContext.Provider>
    )
}

export function useGame() {
    const context = useContext(GameContext)
    if (!context) {
        throw new Error('useGame must be used within GameProvider')
    }
    return context
}
