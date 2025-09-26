"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { AlertTriangle, Shield, MapPin, Users, CheckCircle, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { toast } from "react-hot-toast"
import { Location } from "@/types"

interface SafetyStatusHeaderProps {
  userId: string
}

export function SafetyStatusHeader({ userId }: SafetyStatusHeaderProps) {
  const [isTracking, setIsTracking] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null)
  const [trackingInterval, setTrackingInterval] = useState<NodeJS.Timeout | null>(null)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  const getCurrentPosition = useCallback((): Promise<Location> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser"))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date(),
          }
          resolve(location)
        },
        (error) => {
          let errorMessage = "Unable to retrieve your location"
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location access denied by user"
              break
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information unavailable"
              break
            case error.TIMEOUT:
              errorMessage = "Location request timed out"
              break
          }
          reject(new Error(errorMessage))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      )
    })
  }, [])

  const startTrackingInterval = useCallback(() => {
    const interval = setInterval(async () => {
      try {
        const newLocation = await getCurrentPosition()
        setCurrentLocation(newLocation)
        setLastUpdate(new Date())
        
        // Persist to localStorage
        localStorage.setItem('currentLocation', JSON.stringify(newLocation))
        localStorage.setItem('lastLocationUpdate', new Date().toISOString())
      } catch (err) {
        console.error("Location tracking error:", err)
      }
    }, 30000)
    
    setTrackingInterval(interval)
    return interval
  }, [getCurrentPosition])

  // Load persisted state on mount
  useEffect(() => {
    try {
      const savedTracking = localStorage.getItem('locationTracking')
      const savedSharing = localStorage.getItem('locationSharing')
      const savedLocation = localStorage.getItem('currentLocation')
      const savedLastUpdate = localStorage.getItem('lastLocationUpdate')

      if (savedTracking === 'true') {
        setIsTracking(true)
        // Restart tracking interval
        startTrackingInterval()
      }
      if (savedSharing === 'true') {
        setIsSharing(true)
      }
      if (savedLocation) {
        setCurrentLocation(JSON.parse(savedLocation))
      }
      if (savedLastUpdate) {
        setLastUpdate(new Date(savedLastUpdate))
      }
    } catch (error) {
      console.error('Error loading tracking state:', error)
    }
  }, [startTrackingInterval])

  const startTracking = async () => {
    try {
      // Get initial location
      const location = await getCurrentPosition()
      setCurrentLocation(location)
      setLastUpdate(new Date())

      // Persist initial state
      localStorage.setItem('locationTracking', 'true')
      localStorage.setItem('currentLocation', JSON.stringify(location))
      localStorage.setItem('lastLocationUpdate', new Date().toISOString())

      // Start continuous tracking
      startTrackingInterval()
      setIsTracking(true)
      toast.success("Location tracking started")
    } catch (err: any) {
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
    
    // Clear persisted state
    localStorage.removeItem('locationTracking')
    localStorage.removeItem('locationSharing')
    localStorage.removeItem('currentLocation')
    localStorage.removeItem('lastLocationUpdate')
    
    toast.success("Location tracking stopped")
  }

  const toggleSharing = () => {
    const newSharingState = !isSharing
    setIsSharing(newSharingState)
    
    // Persist sharing state
    if (newSharingState) {
      localStorage.setItem('locationSharing', 'true')
    } else {
      localStorage.removeItem('locationSharing')
    }
    
    toast.success(newSharingState ? "Location sharing started with emergency contacts" : "Location sharing stopped")
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (trackingInterval) {
        clearInterval(trackingInterval)
      }
    }
  }, [trackingInterval])

  const formatLastUpdate = () => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - lastUpdate.getTime()) / 1000)
    if (diff < 60) return `${diff} sec ago`
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`
    return `${Math.floor(diff / 3600)} hr ago`
  }

  return (
    <div className="mb-6 rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          Tourist Safety Status
          <Shield className="h-4 w-4 text-primary-600" />
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">Last updated: {formatLastUpdate()}</span>
          <Link href="/dashboard/location">
            <Button
              variant="outline"
              size="sm"
            >
              View Details
            </Button>
          </Link>
          <Button
            onClick={isTracking ? stopTracking : startTracking}
            variant={isTracking ? "danger" : "primary"}
            size="sm"
          >
            {isTracking ? (
              <>
                <EyeOff className="w-3 h-3 mr-1" />
                Stop Tracking
              </>
            ) : (
              <>
                <Eye className="w-3 h-3 mr-1" />
                Start Tracking
              </>
            )}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`flex items-center gap-3 p-3 rounded-xl border ${
          currentLocation ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
        }`}>
          <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
            currentLocation ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
          }`}>
            <CheckCircle className="h-4 w-4" />
          </div>
          <div>
            <p className={`text-sm font-medium ${currentLocation ? "text-green-900" : "text-gray-700"}`}>
              Location {currentLocation ? "Safe" : "Unknown"}
            </p>
            <p className={`text-xs ${currentLocation ? "text-green-600" : "text-gray-500"}`}>
              {currentLocation ? "Current area: Low risk" : "Enable tracking"}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-3 p-3 rounded-xl border ${
          isSharing ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200"
        }`}>
          <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
            isSharing ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"
          }`}>
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <p className={`text-sm font-medium ${isSharing ? "text-blue-900" : "text-gray-700"}`}>
              Location {isSharing ? "Shared" : "Private"}
            </p>
            <p className={`text-xs ${isSharing ? "text-blue-600" : "text-gray-500"}`}>
              {isSharing ? "4 contacts tracking" : "Not shared"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
          <div className="h-8 w-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-amber-900">Travel Advisory</p>
            <p className="text-xs text-amber-600">Moderate caution</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50 border border-green-200">
          <div className="h-8 w-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-900">Emergency Ready</p>
            <p className="text-xs text-green-600">4 contacts set</p>
          </div>
        </div>
      </div>
      {isTracking && currentLocation && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">Currently Tracking</p>
              <p className="text-xs text-blue-600 font-mono">
                {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
              </p>
            </div>
            <Button onClick={toggleSharing} variant="outline" size="sm">
              {isSharing ? "Stop Sharing" : "Share with Contacts"}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
