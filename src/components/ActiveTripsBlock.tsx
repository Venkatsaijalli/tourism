"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { MapPin, CalendarDays } from "lucide-react"

export interface ActiveTrip {
  id: string
  destination: string
  startDate: string
  endDate: string
  status: "ONGOING" | "UPCOMING"
}

export function ActiveTripsBlock() {
  const [trips, setTrips] = useState<ActiveTrip[]>([])

  useEffect(() => {
    // Load from localStorage if present, else fallback examples
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("activeTrips") : null
      if (raw) {
        setTrips(JSON.parse(raw))
        return
      }
    } catch {}
    setTrips([
      {
        id: "t1",
        destination: "Goa, India",
        startDate: new Date().toISOString().slice(0, 10),
        endDate: new Date(Date.now() + 4 * 24 * 3600 * 1000).toISOString().slice(0, 10),
        status: "ONGOING",
      },
      {
        id: "t2",
        destination: "Kullu Manali, India",
        startDate: new Date(Date.now() + 8 * 24 * 3600 * 1000).toISOString().slice(0, 10),
        endDate: new Date(Date.now() + 13 * 24 * 3600 * 1000).toISOString().slice(0, 10),
        status: "UPCOMING",
      },
    ])
  }, [])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-16 h-64 w-64 rounded-full bg-primary-400/10 blur-3xl" />
        <div className="absolute -bottom-16 -right-20 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-lg font-semibold text-gray-900">Active trips</h4>
          <Link href="/dashboard/trip-planner" className="text-primary-600 text-sm hover:underline">Plan new</Link>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {trips.map((t) => (
            <div key={t.id} className="rounded-xl bg-white/70 border border-gray-200 p-4 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{t.destination}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {t.startDate} → {t.endDate}
                    </p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  t.status === "ONGOING" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                }`}>
                  {t.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
