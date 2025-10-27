import React from 'react'

interface Props {
  task: string
  playlistHint: string
  durationMin: number
  script: string
  onStart: () => void
  isActive: boolean
}

export default function FocusSessionCard({
  task,
  playlistHint,
  durationMin,
  script,
  onStart,
}: Props) {
  return (
    <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl">
      <h2 className="text-sm font-semibold text-white/90 flex items-center justify-between">
        Your personalized block
        <span className="text-[10px] font-medium text-white/50">
          {durationMin} min
        </span>
      </h2>

      <p className="mt-1 text-xs text-white/60">
        Task:{' '}
        <span className="text-white/90 font-medium">
          {task}
        </span>
      </p>

      <p className="mt-1 text-xs text-white/60">
        Sound:{' '}
        <span className="text-white/90 font-medium">
          {playlistHint}
        </span>
      </p>

      <p className="mt-3 whitespace-pre-line text-[11px] leading-relaxed text-white/80">
        {script}
      </p>

      <button
        onClick={onStart}
        className="mt-4 w-full rounded-xl bg-accent/40 px-3 py-2 text-xs font-semibold text-white shadow-card hover:bg-accent/50 transition"
      >
        Start Session
      </button>
    </section>
  )
}
