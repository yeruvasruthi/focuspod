import React from 'react'
import type { Mood } from '../types'

const MOODS: { value: Mood; label: string }[] = [
  { value: 'stressed', label: '😵 Stressed' },
  { value: 'sleepy', label: '😴 Sleepy' },
  { value: 'focused', label: '🎯 Focused' },
  { value: 'sad', label: '😔 Low' },
  { value: 'energized', label: '⚡ Hype' },
]

interface Props {
  mood: Mood
  setMood: (m: Mood) => void
}

export default function MoodSelector({ mood, setMood }: Props) {
  return (
    <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl">
      <h2 className="text-sm font-medium text-white/80 mb-2">
        how are you feeling right now?
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {MOODS.map(m => (
          <button
            key={m.value}
            onClick={() => setMood(m.value)}
            className={`rounded-xl px-3 py-2 text-left text-sm font-medium shadow-card ring-1 ring-white/10 transition ${
              mood === m.value
                ? 'bg-accent/30 text-white'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </section>
  )
}
