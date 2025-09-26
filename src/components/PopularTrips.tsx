"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"

interface Trip {
  title: string
  location: string
  image: string
  // Estimated costs in INR
  flight: number // round trip
  hotelPerNight: number
  foodPerDay: number
  activities: number
  days?: number
}

const trips: Trip[] = [
  {
    title: "Kullu Manali",
    location: "Himachal Pradesh, India",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2000&auto=format&fit=crop",
    flight: 9000,
    hotelPerNight: 2500,
    foodPerDay: 800,
    activities: 3500,
    days: 5,
  },
  {
    title: "Goa Beaches",
    location: "Goa, India",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop",
    flight: 7000,
    hotelPerNight: 3000,
    foodPerDay: 900,
    activities: 4000,
    days: 4,
  },
  {
    title: "Maldives",
    location: "South Asia",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2000&auto=format&fit=crop",
    flight: 35000,
    hotelPerNight: 12000,
    foodPerDay: 2000,
    activities: 15000,
    days: 5,
  },
  {
    title: "Paris Getaway",
    location: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop",
    flight: 55000,
    hotelPerNight: 9000,
    foodPerDay: 2500,
    activities: 12000,
    days: 6,
  },
  {
    title: "Bali Retreat",
    location: "Indonesia",
    image: "https://images.unsplash.com/photo-1509112756314-34a0badb29d4?q=80&w=2000&auto=format&fit=crop",
    flight: 28000,
    hotelPerNight: 4000,
    foodPerDay: 1200,
    activities: 8000,
    days: 5,
  },
  {
    title: "Dubai Skyline",
    location: "UAE",
    image: "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?q=80&w=2000&auto=format&fit=crop",
    flight: 20000,
    hotelPerNight: 6000,
    foodPerDay: 1800,
    activities: 9000,
    days: 4,
  },
]

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n)
}

export function PopularTrips() {
  const [open, setOpen] = useState<Trip | null>(null)

  const totals = useMemo(() =>
    trips.reduce<Record<string, number>>((acc, t) => {
      const days = t.days ?? 5
      acc[t.title] = t.flight + t.hotelPerNight * days + t.foodPerDay * days + t.activities
      return acc
    }, {}),
  [])

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">Popular Trips</h3>
        <Link href="/dashboard/trip-planner" className="text-primary-600 text-sm hover:underline">
          Explore more
        </Link>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {trips.map((trip) => (
          <div
            key={trip.title}
            className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setOpen(trip)}
          >
            <div className="relative h-56 w-full">
              <Image
                src={trip.image}
                alt={trip.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute top-3 right-3">
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-900 shadow">
                  From {formatINR(totals[trip.title])}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h4 className="text-white font-semibold drop-shadow-sm">{trip.title}</h4>
                <p className="text-white/80 text-xs">{trip.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(null)} />
          <div className="relative z-10 w-full max-w-lg rounded-xl bg-white shadow-lg border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-gray-900">{open.title}</h4>
                <p className="text-sm text-gray-600">{open.location}</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700" onClick={() => setOpen(null)}>✕</button>
            </div>
            <div className="p-4 space-y-3">
              <div className="relative h-40 w-full overflow-hidden rounded-lg">
                <Image src={open.image} alt={open.title} fill className="object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-gray-50 p-3 border border-gray-200">
                  <p className="text-gray-500">Round-trip Flight</p>
                  <p className="font-semibold text-gray-900">{formatINR(open.flight)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 border border-gray-200">
                  <p className="text-gray-500">Hotel / Night</p>
                  <p className="font-semibold text-gray-900">{formatINR(open.hotelPerNight)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 border border-gray-200">
                  <p className="text-gray-500">Food / Day</p>
                  <p className="font-semibold text-gray-900">{formatINR(open.foodPerDay)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 border border-gray-200">
                  <p className="text-gray-500">Activities</p>
                  <p className="font-semibold text-gray-900">{formatINR(open.activities)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Assuming {open.days ?? 5} days</p>
                <p className="text-base font-bold text-gray-900">Total: {formatINR(totals[open.title])}</p>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex items-center justify-end gap-2">
              <button className="px-3 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-50" onClick={() => setOpen(null)}>Close</button>
              <Link href={{ pathname: "/dashboard/trip-planner", query: { destination: open.title } }} className="px-3 py-2 text-sm rounded-md bg-primary-600 text-white hover:bg-primary-700">
                Plan this trip
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
