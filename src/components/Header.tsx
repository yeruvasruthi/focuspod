import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()

  return (
    <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-white/90">
          FocusPod
        </h1>
        <p className="text-xs text-white/50">
          personalized focus & calm sessions
        </p>
      </div>

      <button
        onClick={() => navigate('/signin')}
        className="rounded-2xl bg-accent/20 px-3 py-2 text-xs font-medium text-accent shadow-card hover:bg-accent/30"
      >
        Sign In
      </button>
    </header>
  )
}
