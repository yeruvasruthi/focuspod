import React from 'react'

interface Props {
  label: string
  value: string
  note?: string
}

export default function StatsCard({ label, value, note }: Props) {
  return (
    <div className="rounded-xl bg-white/5 p-3 shadow-card ring-1 ring-white/10">
      <div className="text-[10px] font-medium uppercase tracking-wide text-white/50">
        {label}
      </div>
      <div className="text-lg font-semibold text-white/90 leading-none">
        {value}
      </div>
      {note && (
        <div className="text-[10px] text-white/50 mt-1">
          {note}
        </div>
      )}
    </div>
  )
}
