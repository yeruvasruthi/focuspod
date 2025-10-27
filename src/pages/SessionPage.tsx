import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

type Mood =
  | 'stressed'
  | 'sleepy'
  | 'focused'
  | 'sad'
  | 'energized'

interface AudioPrefs {
  vibe: 'piano' | 'lofi' | 'ocean' | 'ambient' | 'energy'
  allowVocals: boolean
  energyLevel: number // 1-10
}

interface SessionState {
  mood: Mood
  task: string
  playlistHint: string
  script: string
  durationMin: number
  audioPrefs: AudioPrefs
}

// picks a YouTube audio source based on prefs
function pickTrackForUser(mood: Mood, prefs: AudioPrefs) {
  // rough rules:
  // - stressed + no vocals → ocean / breathing loop
  if ((mood === 'stressed' || mood === 'sad') && !prefs.allowVocals) {
    return {
      label: 'Ocean Breath Loop',
      youtubeId: '1ZYbU82GVz4', // ocean/relax
    }
  }

  // sleepy & low energy → soft piano
  if (mood === 'sleepy' && prefs.energyLevel <= 3) {
    return {
      label: 'Soft Piano Sleep Focus',
      youtubeId: 'DWcJFNfaw9c',
    }
  }

  // high energy request → upbeat beats
  if (prefs.energyLevel >= 8 || prefs.vibe === 'energy') {
    return {
      label: 'High Focus / Stay Awake Beats',
      youtubeId: '5qap5aO4i9A', // lo-fi hip hop radio but upbeat
    }
  }

  // ambient preference → spacey pads, atmospheric
  if (prefs.vibe === 'ambient') {
    return {
      label: 'Ambient Synth Concentration',
      youtubeId: '1KaOrSuWZeM', // long ambient/space
    }
  }

  // ocean preference always wins
  if (prefs.vibe === 'ocean') {
    return {
      label: 'Calming Ocean',
      youtubeId: '1ZYbU82GVz4',
    }
  }

  // default → chill lofi study beats
  return {
    label: 'Lofi Study Beats',
    youtubeId: 'jfKfPfyJRdk',
  }
}

export default function SessionPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const initialData = (location.state as SessionState | undefined)

  const [mood] = useState<Mood>(initialData?.mood ?? 'focused')
  const [task] = useState(initialData?.task ?? 'Deep work')
  const [playlistHint] = useState(initialData?.playlistHint ?? 'custom mix')
  const [script] = useState(
    initialData?.script ??
      'Breathe. One task. You’re safe here.'
  )
  const [durationMin] = useState(initialData?.durationMin ?? 30)
  const [audioPrefs] = useState<AudioPrefs>(
    initialData?.audioPrefs ?? {
      vibe: 'lofi',
      allowVocals: false,
      energyLevel: 4,
    }
  )

  // countdown timer
  const [secondsLeft, setSecondsLeft] = useState(durationMin * 60)
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [durationMin])

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  // mood tint background
  useEffect(() => {
    const body = document.body
    const map: Record<Mood, string> = {
      focused: 'bg-bgDark',
      stressed: 'bg-[rgb(20,24,39)]',
      sleepy: 'bg-[rgb(9,9,20)]',
      sad: 'bg-[rgb(18,16,24)]',
      energized: 'bg-[rgb(18,20,32)]',
    }
    body.className = `${map[mood]} text-slate-100 transition-colors duration-500`
  }, [mood])

  // pick track for this session
  const rec = pickTrackForUser(mood, audioPrefs)
  const embedUrl = `https://www.youtube.com/embed/${rec.youtubeId}?autoplay=1&loop=1`

  function handleEndSession() {
    alert('Session ended. Reflection is next ✨')
    navigate('/')
  }

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8 sm:px-6 lg:px-8 max-w-lg mx-auto">
      {/* header / context */}
      <div className="w-full flex items-start justify-between mb-6">
        <div className="flex flex-col">
          <div className="text-[10px] text-white/50 uppercase tracking-wide">
            currently focusing on
          </div>
          <div className="text-sm font-semibold text-white/90">{task}</div>
          <div className="text-[10px] text-white/50 mt-1">
            mood:{' '}
            <span className="text-white/80 font-medium">{mood}</span>{' '}
            • sound:{' '}
            <span className="text-white/80 font-medium">{playlistHint}</span>
          </div>
        </div>

        <button
          className="text-[10px] text-white/40 hover:text-white/70 transition"
          onClick={() => navigate('/')}
        >
          ✕ exit
        </button>
      </div>

      {/* timer */}
      <div className="rounded-2xl bg-white/5 p-6 shadow-card ring-1 ring-white/10 backdrop-blur-xl w-full text-center">
        <div className="text-[10px] font-medium uppercase tracking-wide text-white/40">
          remaining
        </div>
        <div className="mt-1 text-4xl font-semibold leading-none text-white/90 tabular-nums">
          {mm}:{ss}
        </div>
        <div className="text-[10px] text-white/50 mt-2">
          total {durationMin} min block
        </div>
      </div>

      {/* AI coaching script */}
      <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl w-full mt-6 text-left">
        <div className="text-[10px] font-medium uppercase tracking-wide text-white/40">
          your guided plan
        </div>
        <p className="mt-2 whitespace-pre-line text-[11px] leading-relaxed text-white/80">
          {script}
        </p>

        <div className="mt-4 text-[10px] text-white/50">
          personalized for your vibe ({audioPrefs.vibe}), energy{' '}
          {audioPrefs.energyLevel}/10, vocals{' '}
          {audioPrefs.allowVocals ? 'ok' : 'off'}.
        </div>
      </section>

      {/* music / soundscape */}
      <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl w-full mt-6">
        <div className="text-[10px] font-medium uppercase tracking-wide text-white/40">
          focus soundscape
        </div>

        <p className="text-[11px] text-white/70 mt-1 mb-3">
          {rec.label} is playing to match your current state.
        </p>

        <div className="aspect-video w-full overflow-hidden rounded-xl ring-1 ring-white/20 shadow-card">
          <iframe
            className="w-full h-full"
            src={embedUrl}
            title="focus audio"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="text-[10px] text-white/40 mt-2 break-words">
          vocals {audioPrefs.allowVocals ? 'allowed' : 'muted preference'} •
          energy {audioPrefs.energyLevel}/10
        </div>
      </section>

      {/* controls */}
      <div className="flex w-full gap-3 mt-6">
        <button
          className="flex-1 rounded-xl bg-accent/40 px-3 py-2 text-xs font-semibold text-white shadow-card hover:bg-accent/50 transition"
          onClick={() => {
            alert(
              'In production this regenerates a new track by calling the playlist API 🎧'
            )
          }}
        >
          new mix
        </button>

        <button
          className="flex-1 rounded-xl bg-white/10 ring-1 ring-white/20 px-3 py-2 text-xs font-semibold text-white/80 hover:bg-white/20 transition"
          onClick={handleEndSession}
        >
          end session
        </button>
      </div>

      <footer className="pb-10 pt-8 text-center text-[10px] text-white/30">
        next: secure AI + Spotify in edge functions
      </footer>
    </main>
  )
}
