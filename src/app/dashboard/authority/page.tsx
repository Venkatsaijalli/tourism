'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Shield, 
  TrendingUp,
  TrendingDown,
  Activity,
  FileText,
  Phone,
  Eye
} from 'lucide-react'

export default function AuthorityDashboard() {
  const [stats, setStats] = useState({
    totalLogins: 1247,
    activeUsers: 89,
    totalComplaints: 156,
    solvedComplaints: 134,
    pendingComplaints: 22,
    emergencyAlerts: 8,
    safeZones: 45,
    riskAreas: 12
  })

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'emergency',
      message: 'Emergency alert from Tourist ID: TST12345 at Red Fort, Delhi',
      time: '2 minutes ago',
      status: 'active'
    },
    {
      id: 2,
      type: 'complaint',
      message: 'New complaint filed: Overcharging at Taj Mahal gift shop',
      time: '15 minutes ago',
      status: 'new'
    },
    {
      id: 3,
      type: 'login',
      message: 'Tourist login from Mumbai, Maharashtra',
      time: '23 minutes ago',
      status: 'info'
    },
    {
      id: 4,
      type: 'resolved',
      message: 'Complaint #C156 resolved: Hotel booking issue',
      time: '1 hour ago',
      status: 'resolved'
    }
  ])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Authority Dashboard</h1>
          <p className="text-gray-600">Monitor tourist activities and manage safety protocols</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">System Active</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Logins Today</p>
                <p className="text-3xl font-bold">{stats.totalLogins.toLocaleString()}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-xs text-blue-100">+12% from yesterday</span>
                </div>
              </div>
              <Users className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Active Users</p>
                <p className="text-3xl font-bold">{stats.activeUsers}</p>
                <div className="flex items-center mt-2">
                  <Activity className="w-4 h-4 mr-1" />
                  <span className="text-xs text-green-100">Currently online</span>
                </div>
              </div>
              <Shield className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium">Pending Complaints</p>
                <p className="text-3xl font-bold">{stats.pendingComplaints}</p>
                <div className="flex items-center mt-2">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className="text-xs text-yellow-100">Requires attention</span>
                </div>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm font-medium">Emergency Alerts</p>
                <p className="text-3xl font-bold">{stats.emergencyAlerts}</p>
                <div className="flex items-center mt-2">
                  <Phone className="w-4 h-4 mr-1" />
                  <span className="text-xs text-red-100">Active incidents</span>
                </div>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Complaints Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>Complaints Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Total Complaints</p>
                  <p className="text-sm text-gray-600">All time</p>
                </div>
                <span className="text-2xl font-bold text-gray-900">{stats.totalComplaints}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-lg font-bold text-green-600">{stats.solvedComplaints}</p>
                  <p className="text-xs text-green-700">Resolved</p>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                  <p className="text-lg font-bold text-yellow-600">{stats.pendingComplaints}</p>
                  <p className="text-xs text-yellow-700">Pending</p>
                </div>
              </div>
              
              <div className="pt-2">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Resolution Rate</span>
                  <span>{Math.round((stats.solvedComplaints / stats.totalComplaints) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${(stats.solvedComplaints / stats.totalComplaints) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-green-600" />
              <span>Safety Zones</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{stats.safeZones}</p>
                  <p className="text-sm text-green-700">Safe Zones</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-600">{stats.riskAreas}</p>
                  <p className="text-sm text-red-700">Risk Areas</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Zone Coverage</span>
                  <span className="font-medium">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
              
              <div className="pt-2 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Last updated: 15 minutes ago
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-purple-600" />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full ${
                  activity.type === 'emergency' ? 'bg-red-100' :
                  activity.type === 'complaint' ? 'bg-yellow-100' :
                  activity.type === 'resolved' ? 'bg-green-100' :
                  'bg-blue-100'
                }`}>
                  {activity.type === 'emergency' && <AlertTriangle className="w-4 h-4 text-red-600" />}
                  {activity.type === 'complaint' && <FileText className="w-4 h-4 text-yellow-600" />}
                  {activity.type === 'resolved' && <CheckCircle className="w-4 h-4 text-green-600" />}
                  {activity.type === 'login' && <Users className="w-4 h-4 text-blue-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                <button className="text-blue-600 hover:text-blue-700">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">View All Tourists</h3>
            <p className="text-sm text-gray-600">Monitor active tourist locations and status</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <FileText className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Manage Complaints</h3>
            <p className="text-sm text-gray-600">Review and resolve tourist complaints</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Emergency Response</h3>
            <p className="text-sm text-gray-600">Handle active emergency situations</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
