'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { LocationTracker } from '@/components/LocationTracker'
import { EmergencyPanicButton } from '@/components/EmergencyPanicButton'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ArrowLeft, MapPin, Clock, Users, AlertTriangle } from 'lucide-react'
import { Location, LocationAlert } from '@/types'
import { contactsCount } from '@/lib/contacts'

export default function LocationPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [recentAlerts, setRecentAlerts] = useState<LocationAlert[]>([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    } else if (user) {
      setIsVisible(true)
      loadRecentAlerts()
    }
  }, [user, loading, router])

  const loadRecentAlerts = () => {
    // Mock recent alerts
    const mockAlerts: LocationAlert[] = [
      {
        id: 'alert1',
        userId: user?.uid || '',
        geofenceId: 'gf1',
        type: 'ENTER',
        severity: 'HIGH',
        message: 'You have entered a high-risk area. Please exercise caution.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        location: {
          latitude: 28.6139,
          longitude: 77.2090,
          accuracy: 10,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        isRead: false
      },
      {
        id: 'alert2',
        userId: user?.uid || '',
        geofenceId: 'gf2',
        type: 'ENTER',
        severity: 'LOW',
        message: 'You have entered a tourist safety zone. Enjoy your visit!',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        location: {
          latitude: 28.6139,
          longitude: 77.2090,
          accuracy: 15,
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
        },
        isRead: true
      }
    ]
    setRecentAlerts(mockAlerts)
  }

  const handleLocationUpdate = (location: Location) => {
    console.log('Location updated:', location)
    // In a real app, this would update the location in Firebase
  }

  const handleGeofenceAlert = (alert: LocationAlert) => {
    console.log('Geofence alert:', alert)
    setRecentAlerts(prev => [alert, ...prev])
  }

  const handleEmergencyTrigger = () => {
    console.log('Emergency triggered!')
    // Handle emergency response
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/dashboard')}
              className="mr-4"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900">Location Tracking</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Location Tracker */}
          <LocationTracker
            userId={user.uid}
            onLocationUpdate={handleLocationUpdate}
            onGeofenceAlert={handleGeofenceAlert}
          />

          {/* Recent Alerts */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-warning-600" />
                <span>Recent Location Alerts</span>
              </CardTitle>
              <CardDescription>
                Your recent safety notifications and location-based alerts
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentAlerts.length === 0 ? (
                <div className="text-center py-8">
                  <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No recent alerts</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border ${
                        alert.severity === 'CRITICAL' ? 'bg-danger-50 border-danger-200' :
                        alert.severity === 'HIGH' ? 'bg-warning-50 border-warning-200' :
                        alert.severity === 'MEDIUM' ? 'bg-blue-50 border-blue-200' :
                        'bg-success-50 border-success-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              alert.severity === 'CRITICAL' ? 'bg-danger-100 text-danger-800' :
                              alert.severity === 'HIGH' ? 'bg-warning-100 text-warning-800' :
                              alert.severity === 'MEDIUM' ? 'bg-blue-100 text-blue-800' :
                              'bg-success-100 text-success-800'
                            }`}>
                              {alert.severity}
                            </span>
                            <span className="text-xs text-gray-500">
                              {alert.type === 'ENTER' ? 'Entered' : 'Exited'} Zone
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 mb-1">
                            {alert.message}
                          </p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{alert.timestamp.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>
                                {alert.location.latitude.toFixed(4)}, {alert.location.longitude.toFixed(4)}
                              </span>
                            </div>
                          </div>
                        </div>
                        {!alert.isRead && (
                          <div className="ml-4">
                            <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary-600" />
                <span>Emergency Contacts</span>
              </CardTitle>
              <CardDescription>
                People who will be notified in case of emergency
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900">Emergency Contacts</h4>
                  <p className="text-sm text-gray-600">Total saved</p>
                  <p className="text-2xl font-bold text-gray-900">{contactsCount(user.uid)}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900">Tip</h4>
                  <p className="text-sm text-gray-600">Set a primary contact to be alerted first.</p>
                </div>
              </div>
              <Button
                onClick={() => router.push('/dashboard/emergency-contacts')}
                variant="outline"
                className="mt-4"
              >
                Manage Contacts
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Emergency Panic Button */}
      <EmergencyPanicButton onEmergencyTrigger={handleEmergencyTrigger} />
    </div>
  )
}
