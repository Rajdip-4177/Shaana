export interface GameState {
    totalPoints: number
    videosWatched: number[]
    gamesCompleted: string[]
    achievements: string[]
    gameScores: {
        memoryMatch?: number
        triviaQuiz?: number
        jigsawPuzzle?: number
        speedClicker?: number
        patternMaster?: number
    }
}

export interface Achievement {
    id: string
    title: string
    description: string
    threshold: number
    unlocked?: boolean
}

export interface TriviaQuestion {
    question: string
    options: string[]
    correctAnswer: number
}

export interface MemoryCard {
    id: number
    emoji: string
    isFlipped: boolean
    isMatched: boolean
}

export interface PuzzlePiece {
    id: number
    correctPosition: number
    currentPosition: number | null
    imageUrl: string
}
