'use client'

import Link from 'next/link'
import { Plane, Shield, Map, Globe } from 'lucide-react'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Plane className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-primary-700">Smart Tourist</p>
            <p className="text-xs text-gray-500">Safety & Travel</p>
          </div>
        </Link>

        <nav className="hidden gap-6 md:flex">
          <Link href="/dashboard" className="text-sm text-gray-700 hover:text-primary-700">Dashboard</Link>
          <Link href="/dashboard/trip-planner" className="text-sm text-gray-700 hover:text-primary-700">Trip Planner</Link>
          <Link href="/blog" className="text-sm text-gray-700 hover:text-primary-700">Blog</Link>
          <Link href="/faq" className="text-sm text-gray-700 hover:text-primary-700">FAQ</Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
            <Map className="h-4 w-4 text-primary-600" />
            <span>Safe Routes</span>
            <Shield className="h-4 w-4 ml-3 text-primary-600" />
            <span>Alerts</span>
            <Globe className="h-4 w-4 ml-3 text-primary-600" />
            <span>Multi‑lang</span>
          </div>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}


