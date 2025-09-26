'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { DigitalIDComponent } from '@/components/DigitalID'
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Shield } from 'lucide-react'
import { DigitalID } from '@/types'

export default function DigitalIDPage() {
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

  const handleIDGenerated = (digitalID: DigitalID) => {
    console.log('Digital ID generated:', digitalID)
    // In a real app, this would save to Firebase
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
              <Shield className="w-6 h-6 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900">Digital Tourist ID</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <DigitalIDComponent
            user={user}
            onIDGenerated={handleIDGenerated}
          />
        </div>
      </main>
    </div>
  )
}
