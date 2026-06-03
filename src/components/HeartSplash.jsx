import { useState, useEffect } from 'react'
import '../styles/HeartSplash.css'

export default function HeartSplash({ onComplete }) {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    // Generate random hearts for splash effect
    const generatedHearts = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      duration: 1 + Math.random() * 0.5,
      size: 20 + Math.random() * 40,
      emoji: ['❤️', '💕', '💖', '💗', '💝', '💞'][Math.floor(Math.random() * 6)]
    }))
    setHearts(generatedHearts)

    // Hide splash after 5 seconds
    const timer = setTimeout(() => {
      onComplete()
    }, 5000)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="heart-splash-container">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="splash-heart"
          style={{
            left: `${heart.left}%`,
            '--delay': `${heart.delay}s`,
            '--duration': `${heart.duration}s`,
            '--size': `${heart.size}px`
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  )
}
