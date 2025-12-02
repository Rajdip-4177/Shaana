import type { Metadata } from 'next'
import './globals.css'
import { GameProvider } from './components/context/GameContext'

export const metadata: Metadata = {
    title: 'Happy Birthday Shaana! 🎉',
    description: 'An epic interactive birthday celebration with games, surprises, and lots of love!',
    viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <GameProvider>
                    {children}
                </GameProvider>
            </body>
        </html>
    )
}
