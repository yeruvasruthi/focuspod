import React from 'react'
import StatsCard from './StatsCard'

export default function AnalyticsSection() {
  return (
    <section className="rounded-2xl bg-white/5 p-4 shadow-card ring-1 ring-white/10 backdrop-blur-xl">
      <h2 className="text-sm font-medium text-white/80 mb-3">
        your focus analytics
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatsCard
          label="weekly focus time"
          value="6h 20m"
          note="+32% vs last week"
        />
        <StatsCard
          label="best window"
          value="8–10 PM"
          note="lofi rain + piano"
        />
        <StatsCard
          label="avg break"
          value="6 min"
          note="healthy (5–7m)"
        />
        <StatsCard
          label="mood trend"
          value="calmer 🌊"
          note="stress ↓ after music"
        />
      </div>

      <p className="text-[10px] text-white/40 mt-4">
        (graph placeholder — will use Recharts time-series for focus sessions)
      </p>
    </section>
  )
}
