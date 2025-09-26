'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { 
  Users, 
  MapPin, 
  AlertTriangle, 
  BarChart3, 
  FileText, 
  Settings,
  TrendingUp,
  Clock,
  Globe,
  Shield
} from 'lucide-react'
import { SystemAnalytics } from '@/types'

export default function AdminPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [analytics, setAnalytics] = useState<SystemAnalytics | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    } else if (user) {
      setIsVisible(true)
      loadAnalytics()
    }
  }, [user, loading, router])

  const loadAnalytics = () => {
    // Mock analytics data
    const mockAnalytics: SystemAnalytics = {
      totalUsers: 1250,
      activeUsers: 890,
      totalTrips: 340,
      activeTrips: 156,
      totalAlerts: 45,
      emergencyAlerts: 12,
      avgResponseTime: 8.5,
      topDestinations: [],
      riskHotspots: [],
      generatedAt: new Date()
    }
    setAnalytics(mockAnalytics)
  }

  const adminCards = [
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: 'User Management',
      description: 'Manage user accounts, permissions, and access levels',
      action: 'Manage Users',
      onClick: () => router.push('/admin/users'),
      color: 'blue'
    },
    {
      icon: <FileText className="w-6 h-6 text-green-600" />,
      title: 'Content Management',
      description: 'Create and manage blog posts, FAQs, and travel guides',
      action: 'Manage Content',
      onClick: () => router.push('/admin/content'),
      color: 'green'
    },
    {
      icon: <MapPin className="w-6 h-6 text-purple-600" />,
      title: 'Geofencing',
      description: 'Configure safety zones and risk areas for location alerts',
      action: 'Manage Zones',
      onClick: () => router.push('/admin/geofencing'),
      color: 'purple'
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
      title: 'Emergency Management',
      description: 'Monitor emergency alerts and response coordination',
      action: 'View Alerts',
      onClick: () => router.push('/admin/emergencies'),
      color: 'red'
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-indigo-600" />,
      title: 'Analytics Dashboard',
      description: 'View detailed analytics and system performance metrics',
      action: 'View Analytics',
      onClick: () => router.push('/admin/analytics'),
      color: 'indigo'
    },
    {
      icon: <Settings className="w-6 h-6 text-gray-600" />,
      title: 'System Settings',
      description: 'Configure system parameters and notification settings',
      action: 'Configure',
      onClick: () => router.push('/admin/settings'),
      color: 'gray'
    }
  ]

  const quickStats = [
    {
      icon: <Users className="w-5 h-5 text-blue-600" />,
      label: 'Total Users',
      value: analytics?.totalUsers.toLocaleString() || '0',
      change: '+12%',
      changeType: 'positive' as const
    },
    {
      icon: <MapPin className="w-5 h-5 text-green-600" />,
      label: 'Active Trips',
      value: analytics?.activeTrips.toLocaleString() || '0',
      change: '+8%',
      changeType: 'positive' as const
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
      label: 'Emergency Alerts',
      value: analytics?.emergencyAlerts.toLocaleString() || '0',
      change: '-15%',
      changeType: 'negative' as const
    },
    {
      icon: <Clock className="w-5 h-5 text-purple-600" />,
      label: 'Avg Response Time',
      value: `${analytics?.avgResponseTime || 0}m`,
      change: '-2m',
      changeType: 'positive' as const
    }
  ]

  const recentActivities = [
    {
      icon: <Users className="w-4 h-4 text-blue-600" />,
      action: 'New user registered',
      details: 'John Doe joined the platform',
      time: '2 minutes ago',
      type: 'user'
    },
    {
      icon: <AlertTriangle className="w-4 h-4 text-red-600" />,
      action: 'Emergency alert triggered',
      details: 'Panic button activated in Delhi',
      time: '15 minutes ago',
      type: 'emergency'
    },
    {
      icon: <FileText className="w-4 h-4 text-green-600" />,
      action: 'Blog post published',
      details: 'Safety tips for solo travelers',
      time: '1 hour ago',
      type: 'content'
    },
    {
      icon: <MapPin className="w-4 h-4 text-purple-600" />,
      action: 'Geofence updated',
      details: 'New safety zone added in Mumbai',
      time: '2 hours ago',
      type: 'geofence'
    },
    {
      icon: <Shield className="w-4 h-4 text-indigo-600" />,
      action: 'Digital ID generated',
      details: 'User completed ID verification',
      time: '3 hours ago',
      type: 'security'
    }
  ]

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
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push('/dashboard')}
              >
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      {stat.icon}
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className={`text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change} from last month
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Admin Tools */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {adminCards.map((card, index) => (
              <Card key={index} className="card-hover cursor-pointer" onClick={card.onClick}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      {card.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {card.description}
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          card.onClick()
                        }}
                      >
                        {card.action}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                <span>Recent Activity</span>
              </CardTitle>
              <CardDescription>
                Latest system events and user activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                    <div className="p-2 bg-white rounded-full">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                    </div>
                    <div className="text-sm text-gray-500">
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Health */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-primary-600" />
                  <span>System Health</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">API Response Time</span>
                    <span className="text-sm text-green-600 font-medium">45ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Database Performance</span>
                    <span className="text-sm text-green-600 font-medium">98%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Uptime</span>
                    <span className="text-sm text-green-600 font-medium">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Active Connections</span>
                    <span className="text-sm text-blue-600 font-medium">1,247</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-primary-600" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    Create New Blog Post
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="w-4 h-4 mr-2" />
                    View User Reports
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Emergency Response Log
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    System Configuration
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
