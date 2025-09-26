"use client"

import { useEffect, useState } from "react"

interface Slice { label: string; value: number; color: string }

interface GlassyPieChartProps {
  title?: string
  slices: Slice[]
}

export function GlassyPieChart({ title = "Trip Breakdown", slices }: GlassyPieChartProps) {
  const [anim, setAnim] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setAnim(true), 150)
    return () => clearTimeout(t)
  }, [])

  const total = slices.reduce((a, b) => a + b.value, 0)
  const radius = 70
  const circumference = 2 * Math.PI * radius

  let offset = 0

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-xl p-5">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-primary-400/10 blur-3xl" />
      </div>
      <h4 className="mb-4 text-lg font-semibold text-gray-900">{title}</h4>
      <div className="flex items-center gap-6">
        <svg width={180} height={180} viewBox="0 0 200 200" className="drop-shadow-sm">
          <g transform="translate(100,100)">
            {slices.map((s, i) => {
              const frac = total === 0 ? 0 : s.value / total
              const len = circumference * frac
              const dashArray = `${len} ${circumference - len}`
              const el = (
                <circle
                  key={s.label}
                  r={radius}
                  cx={0}
                  cy={0}
                  fill="transparent"
                  stroke={s.color}
                  strokeWidth={18}
                  strokeDasharray={dashArray}
                  strokeDashoffset={-offset}
                  style={{
                    transition: "stroke-dasharray 1200ms cubic-bezier(.2,.8,.2,1)",
                  }}
                  className={anim ? "opacity-100" : "opacity-0"}
                />
              )
              offset += len
              return el
            })}
            <circle r={radius} cx={0} cy={0} fill="transparent" stroke="#e5e7eb" strokeWidth={18} className="opacity-30" />
            <circle r={radius - 20} cx={0} cy={0} fill="white" className="opacity-80" />
            <text x={0} y={5} textAnchor="middle" className="fill-gray-900 text-[18px] font-bold">
              {Math.round(total)}%
            </text>
          </g>
        </svg>
        <div className="grid grid-cols-1 gap-2 text-sm">
          {slices.map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} />
              <span className="text-gray-700 font-medium">{s.label}</span>
              <span className="ml-auto text-gray-500">{s.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
