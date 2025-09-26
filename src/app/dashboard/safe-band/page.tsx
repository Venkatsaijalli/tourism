'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { 
  Watch, 
  Bluetooth, 
  Battery, 
  Heart, 
  MapPin, 
  AlertTriangle, 
  CheckCircle,
  Wifi,
  Smartphone,
  Settings
} from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function SafeBandPage() {
  const [isConnected, setIsConnected] = useState(false)
  const [batteryLevel, setBatteryLevel] = useState(85)
  const [heartRate, setHeartRate] = useState(72)
  const [isTracking, setIsTracking] = useState(true)
  const [lastSync, setLastSync] = useState(new Date())

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate heart rate fluctuation
      setHeartRate(prev => prev + Math.floor(Math.random() * 6) - 3)
      
      // Simulate battery drain
      setBatteryLevel(prev => Math.max(0, prev - 0.1))
      
      // Update last sync time
      if (isConnected) {
        setLastSync(new Date())
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isConnected])

  const handleConnect = () => {
    setIsConnected(!isConnected)
    toast.success(isConnected ? 'Safe Band disconnected' : 'Safe Band connected successfully!')
  }

  const handleEmergencyTest = () => {
    toast.success('Emergency alert test sent to your contacts!')
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Safe Band</h1>
          <p className="text-gray-600">Monitor your safety with our smart wearable device</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`h-3 w-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span className="text-sm font-medium text-gray-700">
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {/* Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Watch className="w-5 h-5 text-blue-600" />
            <span>Device Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Bluetooth className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Connection</p>
                    <p className="text-sm text-gray-600">Bluetooth LE</p>
                  </div>
                </div>
                <Button
                  onClick={handleConnect}
                  variant={isConnected ? "outline" : "default"}
                  size="sm"
                >
                  {isConnected ? 'Disconnect' : 'Connect'}
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Battery className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">Battery</p>
                    <p className="text-sm text-gray-600">{batteryLevel.toFixed(0)}% remaining</p>
                  </div>
                </div>
                <div className="w-16 h-2 bg-gray-200 rounded-full">
                  <div 
                    className={`h-2 rounded-full ${
                      batteryLevel > 50 ? 'bg-green-500' : 
                      batteryLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${batteryLevel}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Heart className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="font-medium text-gray-900">Heart Rate</p>
                    <p className="text-2xl font-bold text-blue-600">{heartRate} BPM</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">Location Tracking</p>
                    <p className="text-sm text-green-600">
                      {isTracking ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isConnected && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-800">
                  Last synced: {formatTime(lastSync)}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Safety Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Emergency Features</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border border-red-200 rounded-lg bg-red-50">
              <h4 className="font-medium text-red-900 mb-2">SOS Button</h4>
              <p className="text-sm text-red-700 mb-3">
                Press and hold the side button for 3 seconds to send emergency alert
              </p>
              <Button
                onClick={handleEmergencyTest}
                variant="outline"
                size="sm"
                className="border-red-300 text-red-700 hover:bg-red-100"
              >
                Test Emergency Alert
              </Button>
            </div>

            <div className="p-4 border border-orange-200 rounded-lg bg-orange-50">
              <h4 className="font-medium text-orange-900 mb-2">Fall Detection</h4>
              <p className="text-sm text-orange-700">
                Automatically detects falls and sends alerts if no response
              </p>
            </div>

            <div className="p-4 border border-purple-200 rounded-lg bg-purple-50">
              <h4 className="font-medium text-purple-900 mb-2">Geofence Alerts</h4>
              <p className="text-sm text-purple-700">
                Notifies contacts when entering/leaving safe zones
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-gray-600" />
              <span>Band Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Location Tracking</span>
                <button
                  onClick={() => setIsTracking(!isTracking)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isTracking ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isTracking ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Heart Rate Monitoring</span>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Sleep Tracking</span>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h5 className="font-medium text-gray-900 mb-2">Quick Actions</h5>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Smartphone className="w-4 h-4 mr-2" />
                  Find My Phone
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Wifi className="w-4 h-4 mr-2" />
                  Sync Data
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Health Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-red-600" />
            <span>Health Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">8,247</p>
              <p className="text-sm text-gray-600">Steps Today</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">7.2h</p>
              <p className="text-sm text-gray-600">Sleep Last Night</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">342</p>
              <p className="text-sm text-gray-600">Calories Burned</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
