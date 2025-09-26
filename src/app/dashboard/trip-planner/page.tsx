'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { TripPlanner } from '@/components/TripPlanner'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ArrowLeft, Plane, MapPin, Calendar, DollarSign } from 'lucide-react'
import { Trip } from '@/types'
import { addNotification } from '@/lib/notifications'

export default function TripPlannerPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [userTrips, setUserTrips] = useState<Trip[]>([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    } else if (user) {
      setIsVisible(true)
      loadUserTrips()
    }
  }, [user, loading, router])

  const loadUserTrips = () => {
    // Mock user trips
    const mockTrips: Trip[] = [
      {
        id: 'trip1',
        userId: user?.uid || '',
        title: 'Golden Triangle Adventure',
        description: 'Exploring Delhi, Agra, and Jaipur',
        startDate: new Date('2024-12-01'),
        endDate: new Date('2024-12-05'),
        destinations: [],
        itinerary: [],
        budget: 50000,
        currency: 'INR',
        status: 'PLANNING',
        safetyScore: 8,
        createdAt: new Date('2024-11-01'),
        updatedAt: new Date('2024-11-01')
      },
      {
        id: 'trip2',
        userId: user?.uid || '',
        title: 'Kerala Backwaters',
        description: 'Relaxing houseboat experience',
        startDate: new Date('2024-12-15'),
        endDate: new Date('2024-12-20'),
        destinations: [],
        itinerary: [],
        budget: 35000,
        currency: 'INR',
        status: 'ACTIVE',
        safetyScore: 9,
        createdAt: new Date('2024-10-15'),
        updatedAt: new Date('2024-11-15')
      }
    ]
    setUserTrips(mockTrips)
  }

  const handleTripCreated = (trip: Trip) => {
    setUserTrips(prev => [trip, ...prev])
    addNotification({ title: 'Trip created', message: `${trip.title} added to your plans`, type: 'SUCCESS' })
  }

  const getStatusColor = (status: Trip['status']) => {
    switch (status) {
      case 'PLANNING': return 'bg-blue-100 text-blue-800'
      case 'ACTIVE': return 'bg-green-100 text-green-800'
      case 'COMPLETED': return 'bg-gray-100 text-gray-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getSafetyScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/dashboard')}
                className="hover:bg-gray-100/50"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center">
                  <Plane className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Trip Planner
                  </h1>
                  <p className="text-xs text-gray-500">Plan your perfect journey</p>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                <span>AI-Powered</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center space-x-1">
                <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
                <span>Safety First</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Hero Section */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Create Your Dream Trip
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Let our AI-powered planner create a personalized, safe, and budget-friendly itinerary for your next adventure.
            </p>
          </div>

          {/* Existing Trips */}
          {userTrips.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Your Trips</h3>
                <span className="text-sm text-gray-500">{userTrips.length} trip{userTrips.length !== 1 ? 's' : ''}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="group relative overflow-hidden rounded-xl bg-white border border-gray-200/50 hover:border-primary-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => router.push(`/dashboard/trips/${trip.id}`)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-teal-50/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                            {trip.title}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{trip.description}</p>
                        </div>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                          {trip.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-1 text-gray-500">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(trip.startDate)}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-gray-500">
                            <DollarSign className="w-3 h-3" />
                            <span>₹{trip.budget?.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-1 text-gray-500">
                            <MapPin className="w-3 h-3" />
                            <span>{trip.destinations.length} destinations</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="text-gray-500">Safety:</span>
                            <span className={`font-medium ${getSafetyScoreColor(trip.safetyScore)}`}>
                              {trip.safetyScore}/10
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trip Planner */}
          <TripPlanner
            userId={user.uid}
            onTripCreated={handleTripCreated}
          />
        </div>
      </main>
    </div>
  )
}
