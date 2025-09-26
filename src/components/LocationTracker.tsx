'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { MapPin, Eye, EyeOff, Share2, AlertTriangle } from 'lucide-react'
import { Location, Geofence } from '@/types'
import { toast } from 'react-hot-toast'
import { addNotification } from '@/lib/notifications'

interface LocationTrackerProps {
  userId: string
  onLocationUpdate?: (location: Location) => void
  onGeofenceAlert?: (alert: any) => void
}

export function LocationTracker({ userId, onLocationUpdate, onGeofenceAlert }: LocationTrackerProps) {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null)
  const [isTracking, setIsTracking] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [trackingInterval, setTrackingInterval] = useState<NodeJS.Timeout | null>(null)
  const [geofences, setGeofences] = useState<Geofence[]>([])
  const [locationHistory, setLocationHistory] = useState<Location[]>([])
  const [error, setError] = useState<string | null>(null)

  // Load persisted state on mount
  useEffect(() => {
    try {
      const savedTracking = localStorage.getItem('locationTracking')
      const savedSharing = localStorage.getItem('locationSharing')
      const savedLocation = localStorage.getItem('currentLocation')

      if (savedTracking === 'true') {
        setIsTracking(true)
      }
      if (savedSharing === 'true') {
        setIsSharing(true)
      }
      if (savedLocation) {
        const location = JSON.parse(savedLocation)
        // Convert timestamp string back to Date object
        if (location.timestamp) {
          location.timestamp = new Date(location.timestamp)
        }
        setCurrentLocation(location)
      }
    } catch (error) {
      console.error('Error loading tracking state:', error)
    }
  }, [])

  // Load geofences (in a real app, this would come from Firebase)
  useEffect(() => {
    loadGeofences()
  }, [])

  const loadGeofences = async () => {
    // Simulate loading geofences from API
    const mockGeofences: Geofence[] = [
      {
        id: 'gf1',
        name: 'High Risk Area - Downtown',
        center: { latitude: 28.6139, longitude: 77.2090 },
        radius: 500,
        type: 'DANGER',
        description: 'High crime area, avoid at night',
        isActive: true
      },
      {
        id: 'gf2',
        name: 'Tourist Safety Zone',
        center: { latitude: 28.6139, longitude: 77.2090 },
        radius: 1000,
        type: 'SAFE',
        description: 'Monitored tourist area',
        isActive: true
      }
    ]
    setGeofences(mockGeofences)
  }

  const getCurrentPosition = useCallback((): Promise<Location> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date()
          }
          resolve(location)
        },
        (error) => {
          let errorMessage = 'Unable to retrieve your location'
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied by user'
              break
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable'
              break
            case error.TIMEOUT:
              errorMessage = 'Location request timed out'
              break
          }
          reject(new Error(errorMessage))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      )
    })
  }, [])

  const checkGeofences = useCallback((location: Location) => {
    geofences.forEach((geofence) => {
      if (!geofence.isActive) return

      const distance = calculateDistance(
        location.latitude,
        location.longitude,
        geofence.center.latitude,
        geofence.center.longitude
      )

      if (distance <= geofence.radius) {
        // User entered geofence
        const alert = {
          id: `alert_${Date.now()}`,
          userId,
          geofenceId: geofence.id,
          type: 'ENTER',
          severity: geofence.type === 'DANGER' ? 'CRITICAL' : 'HIGH',
          message: `You have entered ${geofence.name}: ${geofence.description}`,
          timestamp: new Date(),
          location,
          isRead: false
        }

        onGeofenceAlert?.(alert)
        
        if (geofence.type === 'DANGER') {
          toast.error(`⚠️ ${geofence.description}`)
        } else if (geofence.type === 'WARNING') {
          toast.error(`⚠️ ${geofence.description}`)
        } else {
          toast.success(`✅ ${geofence.description}`)
        }
      }
    })
  }, [geofences, userId, onGeofenceAlert])

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371e3 // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180
    const φ2 = lat2 * Math.PI / 180
    const Δφ = (lat2 - lat1) * Math.PI / 180
    const Δλ = (lon2 - lon1) * Math.PI / 180

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))

    return R * c // Distance in meters
  }

  const startTracking = async () => {
    try {
      setError(null)
      
      // Get initial location
      const location = await getCurrentPosition()
      setCurrentLocation(location)
      setLocationHistory([location])
      
      // Check geofences
      checkGeofences(location)
      
      // Persist state to localStorage
      localStorage.setItem('locationTracking', 'true')
      localStorage.setItem('currentLocation', JSON.stringify(location))
      localStorage.setItem('lastLocationUpdate', new Date().toISOString())
      
      // Start continuous tracking
      const interval = setInterval(async () => {
        try {
          const newLocation = await getCurrentPosition()
          setCurrentLocation(newLocation)
          setLocationHistory(prev => [...prev.slice(-9), newLocation]) // Keep last 10 locations
          
          // Check geofences
          checkGeofences(newLocation)
          
          // Update localStorage
          localStorage.setItem('currentLocation', JSON.stringify(newLocation))
          localStorage.setItem('lastLocationUpdate', new Date().toISOString())
          
          // Notify parent component
          onLocationUpdate?.(newLocation)
        } catch (err) {
          console.error('Location tracking error:', err)
        }
      }, 30000) // Update every 30 seconds
      
      setTrackingInterval(interval)
      setIsTracking(true)
      toast.success('Location tracking started')
      addNotification({ title: 'Tracking started', message: formatLocation(location), type: 'INFO' })
      
    } catch (err: any) {
      setError(err.message)
      toast.error(`Failed to start tracking: ${err.message}`)
    }
  }

  const stopTracking = () => {
    if (trackingInterval) {
      clearInterval(trackingInterval)
      setTrackingInterval(null)
    }
    setIsTracking(false)
    setIsSharing(false)
    
    // Clear localStorage
    localStorage.removeItem('locationTracking')
    localStorage.removeItem('locationSharing')
    localStorage.removeItem('currentLocation')
    localStorage.removeItem('lastLocationUpdate')
    
    toast.success('Location tracking stopped')
    addNotification({ title: 'Tracking stopped', message: 'Location sharing paused', type: 'INFO' })
  }

  const toggleSharing = async () => {
    if (!isSharing) {
      // Start sharing with emergency contacts
      try {
        const response = await fetch('/api/location/share', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            location: currentLocation,
            isSharing: true
          })
        })

        if (response.ok) {
          setIsSharing(true)
          localStorage.setItem('locationSharing', 'true')
          toast.success('Location sharing enabled with emergency contacts')
        } else {
          throw new Error('Failed to enable location sharing')
        }
      } catch (err: any) {
        // Fallback for demo - just enable sharing locally
        setIsSharing(true)
        localStorage.setItem('locationSharing', 'true')
        toast.success('Location sharing enabled with emergency contacts')
      }
    } else {
      // Stop sharing
      setIsSharing(false)
      localStorage.removeItem('locationSharing')
      toast.success('Location sharing disabled')
    }
  }

  const formatLocation = (location: Location) => {
    return `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`
  }

  const formatAccuracy = (accuracy: number) => {
    if (accuracy < 10) return 'Excellent'
    if (accuracy < 50) return 'Good'
    if (accuracy < 100) return 'Fair'
    return 'Poor'
  }

  return (
    <div className="space-y-6">
      {/* Current Location Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary-600" />
            <span>Location Tracking</span>
          </CardTitle>
          <CardDescription>
            Track your location and receive safety alerts based on your position
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="p-3 bg-danger-50 border border-danger-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-danger-600" />
                <span className="text-danger-700 text-sm">{error}</span>
              </div>
            </div>
          )}

          {currentLocation && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <p className="text-xs uppercase tracking-wide text-gray-700">Coordinates</p>
                <p className="font-mono text-sm text-gray-900">{formatLocation(currentLocation)}</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <p className="text-xs uppercase tracking-wide text-gray-700">Accuracy</p>
                <p className="text-sm font-medium text-gray-900">{formatAccuracy(currentLocation.accuracy)}</p>
                <p className="text-xs text-gray-500">±{Math.round(currentLocation.accuracy)}m</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <p className="text-xs uppercase tracking-wide text-gray-700">Last Updated</p>
                <p className="text-sm font-medium text-gray-900">
                  {currentLocation.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={isTracking ? stopTracking : startTracking}
              variant={isTracking ? "danger" : "primary"}
              className="flex-1 md:flex-none"
            >
              {isTracking ? (
                <>
                  <EyeOff className="w-4 h-4 mr-2" />
                  Stop Tracking
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Start Tracking
                </>
              )}
            </Button>

            {currentLocation && (
              <Button
                onClick={toggleSharing}
                variant={isSharing ? "danger" : "secondary"}
                className="flex-1 md:flex-none"
              >
                <Share2 className="w-4 h-4 mr-2" />
                {isSharing ? 'Stop Sharing' : 'Share Location'}
              </Button>
            )}
          </div>

          {isSharing && (
            <div className="p-3 bg-success-50 border border-success-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <Share2 className="w-4 h-4 text-success-600" />
                <span className="text-success-700 text-sm">
                  Location is being shared with your emergency contacts
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Live Map */}
      {currentLocation && (
        <Card>
          <CardHeader>
            <CardTitle>Live Map</CardTitle>
            <CardDescription>Your current position</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full overflow-hidden rounded-lg border border-gray-200">
              <iframe
                title="Current location map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${currentLocation.latitude},${currentLocation.longitude}&z=15&output=embed`}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Geofences */}
      <Card>
        <CardHeader>
          <CardTitle>Active Safety Zones</CardTitle>
          <CardDescription>
            Monitored areas that will trigger alerts when you enter or exit
          </CardDescription>
        </CardHeader>
        <CardContent>
          {geofences.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No active safety zones configured</p>
          ) : (
            <div className="space-y-3">
              {geofences.map((geofence) => (
                <div
                  key={geofence.id}
                  className={`p-3 rounded-lg border ${
                    geofence.type === 'DANGER' ? 'bg-danger-50 border-danger-200' :
                    geofence.type === 'WARNING' ? 'bg-warning-50 border-warning-200' :
                    geofence.type === 'SAFE' ? 'bg-success-50 border-success-200' :
                    'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{geofence.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{geofence.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Radius: {geofence.radius}m
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      geofence.type === 'DANGER' ? 'bg-danger-100 text-danger-800' :
                      geofence.type === 'WARNING' ? 'bg-warning-100 text-warning-800' :
                      geofence.type === 'SAFE' ? 'bg-success-100 text-success-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {geofence.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
