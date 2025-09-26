'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { 
  Map, 
  Shield, 
  AlertTriangle, 
  Plane, 
  Users, 
  Globe, 
  Bell, 
  Settings, 
  LogOut,
  Home,
  FileText,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Watch
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className = '' }: SidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isCollapsed, setIsCollapsed] = useState(false)

  // Initialize collapsed state from localStorage on mount
  useEffect(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('sidebar:collapsed') : null
      if (saved !== null) {
        setIsCollapsed(saved === '1')
      }
    } catch (e) {
      // ignore storage access issues
    }
  }, [])

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sidebar:collapsed', next ? '1' : '0')
        }
      } catch (e) {
        // ignore storage access issues
      }
      return next
    })
  }

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      current: pathname === '/dashboard'
    },
    {
      name: 'Location Tracking',
      href: '/dashboard/location',
      icon: Map,
      current: pathname === '/dashboard/location'
    },
    {
      name: 'Emergency Panic',
      href: '/dashboard/emergency',
      icon: AlertTriangle,
      current: pathname === '/dashboard/emergency'
    },
    {
      name: 'Emergency Contacts',
      href: '/dashboard/emergency-contacts',
      icon: Users,
      current: pathname === '/dashboard/emergency-contacts'
    },
    {
      name: 'Trip Planner',
      href: '/dashboard/trip-planner',
      icon: Plane,
      current: pathname === '/dashboard/trip-planner'
    },
    {
      name: 'Digital ID',
      href: '/dashboard/digital-id',
      icon: Shield,
      current: pathname === '/dashboard/digital-id'
    },
    {
      name: 'Safe Band',
      href: '/dashboard/safe-band',
      icon: Watch,
      current: pathname === '/dashboard/safe-band'
    },
    {
      name: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
      current: pathname === '/dashboard/settings'
    }
  ]

  const externalItems = [
    {
      name: 'Blog',
      href: '/blog',
      icon: FileText,
      current: pathname === '/blog'
    },
    {
      name: 'FAQ',
      href: '/faq',
      icon: HelpCircle,
      current: pathname === '/faq'
    }
  ]

  return (
    <div className={`flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    } ${className}`}>
      {/* Toggle Button */}
      <div className="absolute -right-3 top-6 z-10">
        <Button
          variant="outline"
          size="sm"
          onClick={toggleSidebar}
          className="h-6 w-6 p-0 rounded-full bg-white border-gray-300 shadow-sm hover:bg-gray-50"
        >
          {isCollapsed ? (
            <ChevronRight className="h-3 w-3" />
          ) : (
            <ChevronLeft className="h-3 w-3" />
          )}
        </Button>
      </div>

      {/* Logo */}
      <div className={`flex items-center border-b border-gray-200 ${
        isCollapsed ? 'px-3 py-4 justify-center' : 'px-6 py-4'
      }`}>
        <div className={`flex items-center ${isCollapsed ? '' : 'space-x-3'}`}>
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 text-white shadow-md">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-400 border border-white flex items-center justify-center">
              <Shield className="h-1.5 w-1.5 text-white" />
            </div>
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                SafeTravel
              </h1>
              <p className="text-xs text-gray-500 font-medium">Tourism & Safety Platform</p>
            </div>
          )}
        </div>
      </div>

      {/* User Info */}
      {!isCollapsed && (
        <Link href="/dashboard/settings" className="block px-6 py-4 border-b border-gray-200 hover:bg-gray-50">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
              <span className="text-sm font-medium text-primary-600">
                {user?.displayName?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.displayName || 'User'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {user?.email}
              </p>
            </div>
          </div>
        </Link>
      )}

      {/* Navigation */}
      <nav className={`flex-1 py-4 space-y-1 overflow-y-auto ${
        isCollapsed ? 'px-2' : 'px-4'
      }`}>
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center text-sm font-medium rounded-md transition-colors ${
                  isCollapsed 
                    ? 'px-2 py-3 justify-center' 
                    : 'px-3 py-2'
                } ${
                  item.current
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                <Icon
                  className={`h-5 w-5 flex-shrink-0 ${
                    isCollapsed ? '' : 'mr-3'
                  } ${
                    item.current ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {!isCollapsed && item.name}
              </Link>
            )
          })}
        </div>

        {/* Separator */}
        <div className="border-t border-gray-200 my-4"></div>

        {/* External Links */}
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Resources
            </p>
          )}
          {externalItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center text-sm font-medium rounded-md transition-colors ${
                  isCollapsed 
                    ? 'px-2 py-3 justify-center' 
                    : 'px-3 py-2'
                } ${
                  item.current
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                <Icon
                  className={`h-5 w-5 flex-shrink-0 ${
                    isCollapsed ? '' : 'mr-3'
                  } ${
                    item.current ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {!isCollapsed && item.name}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className={`py-4 border-t border-gray-200 ${
        isCollapsed ? 'px-2' : 'px-4'
      }`}>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className={`w-full text-gray-700 hover:text-gray-900 hover:bg-gray-50 ${
            isCollapsed ? 'justify-center px-2' : 'justify-start'
          }`}
          title={isCollapsed ? 'Logout' : undefined}
        >
          <LogOut className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
          {!isCollapsed && 'Logout'}
        </Button>
      </div>
    </div>
  )
}
