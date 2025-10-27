import React from 'react'

export interface AudioPrefs {
  vibe: 'piano' | 'lofi' | 'ocean' | 'ambient' | 'energy'
  allowVocals: boolean
  energyLevel: number // 1-10
}

interface Props {
  prefs: AudioPrefs
  setPrefs: (next: AudioPrefs) => void
}

export default function AudioPreferences({ prefs, setPrefs }: Props) {
  return (
    <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl">
      <h2 className="text-sm font-medium text-white/80 mb-2">
        what should we play for you?
      </h2>

      {/* vibe */}
      <label className="block text-[11px] text-white/60 mb-1">
        choose a vibe
      </label>
      <select
        value={prefs.vibe}
        onChange={(e) =>
          setPrefs({ ...prefs, vibe: e.target.value as AudioPrefs['vibe'] })
        }
        className="w-full rounded-xl bg-black/30 px-3 py-2 text-sm text-white/90 outline-none ring-1 ring-white/20 mb-3"
      >
        <option value="piano">calm piano + rain</option>
        <option value="lofi">lofi / chillhop</option>
        <option value="ocean">ocean / white noise</option>
        <option value="ambient">ambient synth / space pad</option>
        <option value="energy">upbeat focus beats</option>
      </select>

      {/* energy slider */}
      <label className="block text-[11px] text-white/60 mb-1">
        energy level
      </label>
      <input
        type="range"
        min={1}
        max={10}
        value={prefs.energyLevel}
        onChange={(e) =>
          setPrefs({ ...prefs, energyLevel: Number(e.target.value) })
        }
        className="w-full mb-3"
      />
      <div className="text-[10px] text-white/40 mb-4">
        {prefs.energyLevel <= 3
          ? 'very calm'
          : prefs.energyLevel <= 7
          ? 'balanced focus'
          : 'hype / keep me awake'}
      </div>

      {/* vocals toggle */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-white/60">
          vocals okay?
        </span>
        <button
          onClick={() =>
            setPrefs({ ...prefs, allowVocals: !prefs.allowVocals })
          }
          className={`text-[11px] px-2 py-1 rounded-lg ring-1 ring-white/20 ${
            prefs.allowVocals
              ? 'bg-accent/40 text-white'
              : 'bg-black/30 text-white/60'
          }`}
        >
          {prefs.allowVocals ? 'yes' : 'no'}
        </button>
      </div>
    </section>
  )
}
