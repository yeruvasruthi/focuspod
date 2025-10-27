import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import MoodSelector from '../components/MoodSelector'
import FocusSessionCard from '../components/FocusSessionCard'
import AnalyticsSection from '../components/AnalyticsSection'
import AudioPreferences, { AudioPrefs } from '../components/AudioPreferences'
import type { Mood } from '../types'

function generateAIScript(mood: Mood, task: string) {
  if (mood === 'stressed') {
    return (
      "Okay. Here's the plan:\n" +
      "1. Breathe with me for 60 seconds. Slow in / slow out.\n" +
      "2. We'll work 25 minutes with ocean background.\n" +
      "3. Every 5 minutes, unclench your jaw + drop your shoulders.\n" +
      "4. Your only job: rough draft, not perfect.\n" +
      "You've got this."
    )
  }
  return (
    "We'll lock in for 30 minutes.\n" +
    "Phone on Do Not Disturb.\n" +
    "Music: soft piano + rain.\n" +
    "Goal: Finish the next meaningful step, nothing extra."
  )
}

export default function App() {
  const navigate = useNavigate()

  const [mood, setMood] = useState<Mood>('focused')
  const [task, setTask] = useState('Finish slides for presentation')
  const [playlistHint, setPlaylistHint] = useState('lofi rain + soft piano')
  const [script, setScript] = useState(generateAIScript('focused', task))

  // NEW: user audio prefs
  const [audioPrefs, setAudioPrefs] = useState<AudioPrefs>({
    vibe: 'lofi',
    allowVocals: false,
    energyLevel: 4,
  })

  useEffect(() => {
    setScript(generateAIScript(mood, task))

    if (mood === 'sleepy') {
      setPlaylistHint('gentle piano + brown noise')
    } else if (mood === 'energized') {
      setPlaylistHint('uptempo synthwave focus mix')
    } else if (mood === 'stressed') {
      setPlaylistHint('ocean + deep breathing loop')
    } else {
      setPlaylistHint('lofi rain + soft piano')
    }

    // mood tint on body background
    const body = document.body
    const map: Record<Mood, string> = {
      focused: 'bg-bgDark',
      stressed: 'bg-[rgb(20,24,39)]',
      sleepy: 'bg-[rgb(9,9,20)]',
      sad: 'bg-[rgb(18,16,24)]',
      energized: 'bg-[rgb(18,20,32)]',
    }
    body.className = `${map[mood]} text-slate-100 transition-colors duration-500`
  }, [mood, task])

  function handleStartSession() {
    // navigate to /session and pass all session context
    navigate('/session', {
      state: {
        mood,
        task,
        playlistHint,
        script,
        durationMin: 30,
        audioPrefs,
      },
    })
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8 flex flex-col gap-6 max-w-3xl mx-auto">
      <Header />

      <MoodSelector mood={mood} setMood={setMood} />

      {/* task input */}
      <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl">
        <h2 className="text-sm font-medium text-white/80 mb-2">
          what are you working on?
        </h2>

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full rounded-xl bg-black/30 px-3 py-2 text-sm text-white/90 shadow-inner outline-none ring-1 ring-white/20 placeholder:text-white/30"
          placeholder="ex: prep for meeting, study algorithms, clean inbox…"
        />
      </section>

      {/* NEW: audio prefs */}
      <AudioPreferences prefs={audioPrefs} setPrefs={setAudioPrefs} />

      {/* personalized block */}
      <FocusSessionCard
        task={task}
        playlistHint={playlistHint}
        durationMin={30}
        script={script}
        onStart={handleStartSession}
        isActive={false}
      />

      <AnalyticsSection />

      <footer className="pb-10 text-center text-[10px] text-white/30">
        FocusPod • prototype • Supabase + OpenAI ready
      </footer>
    </main>
  )
}
