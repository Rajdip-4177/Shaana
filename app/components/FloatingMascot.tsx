'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGame } from './context/GameContext'
import { X, Minimize2 } from 'lucide-react'

const reactions = [
    { emoji: '🎉', message: 'Awesome!' },
    { emoji: '👏', message: 'Great job!' },
    { emoji: '🌟', message: 'Amazing!' },
    { emoji: '💪', message: 'Keep going!' },
    { emoji: '🎊', message: 'Fantastic!' },
]

export default function FloatingMascot() {
    // Mascot disabled per request – render nothing
    return null
}
