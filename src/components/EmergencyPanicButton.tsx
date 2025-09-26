'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { AlertTriangle, Phone, MapPin, Clock } from 'lucide-react'
import { toast } from 'react-hot-toast'

interface EmergencyPanicButtonProps {
  className?: string
  onEmergencyTrigger?: () => void
}

export function EmergencyPanicButton({ className, onEmergencyTrigger }: EmergencyPanicButtonProps) {
  const router = useRouter()
  const [isPressed, setIsPressed] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handlePanicPress = () => {
    setIsPressed(true)
    setCountdown(5)
    
    // Start countdown
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          triggerEmergency()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handlePanicRelease = () => {
    if (countdown > 0) {
      setIsPressed(false)
      setCountdown(0)
      toast.success('Emergency alert cancelled')
    }
  }

  const triggerEmergency = async () => {
    try {
      // Get current location
      const position = await getCurrentPosition()
      
      // Send emergency alert
      const emergencyData = {
        timestamp: new Date().toISOString(),
        location: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        },
        userId: 'current-user-id', // This should come from auth context
        type: 'PANIC_BUTTON'
      }

      // Call emergency API
      const response = await fetch('/api/emergency', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emergencyData)
      })

      if (response.ok) {
        toast.success('Emergency alert sent! Help is on the way.')
        onEmergencyTrigger?.()
      } else {
        throw new Error('Failed to send emergency alert')
      }
    } catch (error) {
      console.error('Emergency alert error:', error)
      toast.error('Failed to send emergency alert. Please try again or call emergency services directly.')
    } finally {
      setIsPressed(false)
      setCountdown(0)
    }
  }

  const getCurrentPosition = (): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        resolve,
        reject,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      )
    })
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      <div className="relative">
        <Button
          className={`w-20 h-20 rounded-full shadow-lg transition-all duration-200 ${
            isPressed 
              ? 'bg-danger-700 scale-110' 
              : 'bg-danger-600 hover:bg-danger-700 panic-button'
          }`}
          onMouseDown={handlePanicPress}
          onMouseUp={handlePanicRelease}
          onTouchStart={handlePanicPress}
          onTouchEnd={handlePanicRelease}
          onMouseLeave={handlePanicRelease}
        >
          <AlertTriangle className="w-8 h-8 text-white" />
        </Button>
        
        <div className="absolute left-0 -top-12 flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => router.push('/dashboard/emergency-contacts')}>
            Manage contacts
          </Button>
        </div>
        
        {countdown > 0 && (
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
            <span className="text-danger-600 font-bold text-sm">{countdown}</span>
          </div>
        )}
        
        {/* Emergency info tooltip */}
        <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-5 h-5 text-danger-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">Emergency Panic Button</h4>
              <p className="text-xs text-gray-600 mt-1">
                Hold for 5 seconds to send emergency alert to authorities and your emergency contacts.
              </p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Phone className="w-3 h-3" />
                  <span>Calls emergency services</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span>Sends your location</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>5-second countdown</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
