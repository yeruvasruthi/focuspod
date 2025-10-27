import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SignInPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSignIn(e: React.FormEvent) {
    e.preventDefault()
    console.log('Sign-in attempted with', { email, password })
    alert(`Signed in as ${email} (mock only)`)
    navigate('/') // go back home
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-bgDark text-white px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white/5 p-6 shadow-card ring-1 ring-white/10 backdrop-blur-xl">
        <h1 className="text-xl font-semibold text-center mb-6">
          Welcome back 👋
        </h1>

        <form onSubmit={handleSignIn} className="flex flex-col gap-3">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl bg-black/30 px-3 py-2 text-sm text-white/90 outline-none ring-1 ring-white/20 placeholder:text-white/40"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl bg-black/30 px-3 py-2 text-sm text-white/90 outline-none ring-1 ring-white/20 placeholder:text-white/40"
          />

          <button
            type="submit"
            className="mt-2 rounded-xl bg-accent/40 px-3 py-2 text-sm font-semibold text-white hover:bg-accent/50 transition"
          >
            Sign In
          </button>
        </form>

        <button
          onClick={() => navigate('/')}
          className="mt-4 w-full text-xs text-white/50 hover:text-white/70"
        >
          ← Back to Home
        </button>
      </div>
    </main>
  )
}
