'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { DashboardLayout } from '@/components/DashboardLayout'
import { ActiveTripsBlock } from '@/components/ActiveTripsBlock'
import { GlassyPieChart } from '@/components/GlassyPieChart'
import { PopularTrips } from '@/components/PopularTrips'
import { SafetyStatusHeader } from '@/components/SafetyStatusHeader'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    } else if (user) {
      setIsVisible(true)
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.displayName?.split(' ')[0] || 'Traveler'}!
        </h2>
        <p className="text-gray-600">
          Your safety dashboard is ready. Monitor your location, plan trips, and stay connected.
        </p>
      </div>

      {/* Tourist Safety Status */}
      <SafetyStatusHeader userId={user.uid} />

      {/* Glassy Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ActiveTripsBlock />
        <GlassyPieChart
          title="Trip Budget Split"
          slices={[
            { label: 'Flights', value: 35, color: '#60a5fa' },
            { label: 'Hotels', value: 30, color: '#34d399' },
            { label: 'Food', value: 20, color: '#fbbf24' },
            { label: 'Activities', value: 15, color: '#f87171' },
          ]}
        />
      </div>

      {/* Popular Trips */}
      <PopularTrips />
    </DashboardLayout>
  )
}
