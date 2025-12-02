import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const POINTS = {
    VIDEO_WATCHED: 15,
    MEMORY_MATCH_PAIR: 50,
    MEMORY_MATCH_PERFECT: 100,
    TRIVIA_CORRECT: 20,
    TRIVIA_SPEED_BONUS: 10,
    PUZZLE_COMPLETE: 150,
    SPEED_CLICK: 5,
    SPEED_CLICK_BONUS: 50,
    PATTERN_LEVEL: 50,
    FINAL_GIFT_THRESHOLD: 1500,
}

export const ACHIEVEMENTS = {
    FIRST_POINTS: { id: 'first_points', title: 'Getting Started!', description: 'Earned your first points', threshold: 1 },
    BRONZE: { id: 'bronze', title: 'Bronze Star', description: 'Reached 100 points', threshold: 100 },
    SILVER: { id: 'silver', title: 'Silver Star', description: 'Reached 250 points', threshold: 250 },
    GOLD: { id: 'gold', title: 'Gold Star', description: 'Reached 400 points', threshold: 400 },
    PLATINUM: { id: 'platinum', title: 'Platinum Star', description: 'Reached 500 points', threshold: 500 },
}

export function getLevelFromPoints(points: number): string {
    if (points >= 500) return 'Platinum'
    if (points >= 400) return 'Gold'
    if (points >= 250) return 'Silver'
    if (points >= 100) return 'Bronze'
    return 'Beginner'
}

export function getLevelColor(level: string): string {
    switch (level) {
        case 'Platinum': return 'from-purple-400 to-pink-400'
        case 'Gold': return 'from-yellow-400 to-orange-400'
        case 'Silver': return 'from-gray-300 to-gray-400'
        case 'Bronze': return 'from-orange-600 to-yellow-700'
        default: return 'from-gray-600 to-gray-700'
    }
}

export function shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
}
