'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Map, Shield, Plane, Users, AlertTriangle, Globe } from 'lucide-react'
import { NavBar } from '@/components/NavBar'
import { Hero } from '@/components/Hero'
import { TravelHighlights } from '@/components/TravelHighlights'

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: <Shield className="w-8 h-8 text-primary-600" />,
      title: "Real-time Safety Alerts",
      description: "Get instant notifications when entering high-risk areas with our advanced geofencing technology."
    },
    {
      icon: <Map className="w-8 h-8 text-primary-600" />,
      title: "Location Tracking",
      description: "Share your location with emergency contacts and authorities for enhanced safety."
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-primary-600" />,
      title: "Emergency Panic Button",
      description: "One-tap emergency alert system that notifies authorities and your contacts instantly."
    },
    {
      icon: <Plane className="w-8 h-8 text-primary-600" />,
      title: "AI Trip Planning",
      description: "Get personalized travel recommendations with cost optimization and safety insights."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: "Digital Tourist ID",
      description: "Secure blockchain-based digital identification for seamless travel documentation."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary-600" />,
      title: "Multi-language Support",
      description: "Available in English and 10+ Indian regional languages for better accessibility."
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <NavBar />
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Safe Travel
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform combines cutting-edge technology with user-friendly design 
              to ensure your safety and enhance your travel experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 text-center card-hover"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TravelHighlights />

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Travel Safely?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of travelers who trust our platform for their safety and trip planning needs.
          </p>
          {!user && (
            <Button 
              onClick={() => router.push('/auth/register')}
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Start Your Journey
            </Button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">Smart Tourist Platform</h3>
              <p className="text-gray-400 mb-4">
                Your trusted companion for safe and smart travel. We use advanced technology 
                to ensure your safety and enhance your travel experience.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/blog" className="hover:text-white transition-colors">Travel Blog</a></li>
                <li><a href="/faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/help" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/emergency" className="hover:text-white transition-colors">Emergency</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Smart Tourist Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
