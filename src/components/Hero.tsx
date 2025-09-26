'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { useRouter } from 'next/navigation'

export function Hero() {
  const router = useRouter()
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image 
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
          alt="Travel background"
          fill
          className="object-cover opacity-25"
          priority
        />
      </div>
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
            Travel safer with smart guidance
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Live location safety, panic alerts and AI itineraries for stress‑free journeys across India.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-4">
            <Button className="bg-primary-600 hover:bg-primary-700 text-white" onClick={() => router.push('/dashboard/trip-planner')}>Plan a trip</Button>
            <Button variant="outline" onClick={() => router.push('/blog')}>Read travel tips</Button>
          </div>
        </div>
      </div>
    </section>
  )
}


