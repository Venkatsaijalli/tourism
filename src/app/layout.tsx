import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'
import { Toaster } from 'react-hot-toast'
import { Sidebar } from '@/components/Sidebar'
import { Header } from '@/components/Header'
import { EmergencyPanicButton } from '@/components/EmergencyPanicButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SafeTravel - Tourism & Safety Platform',
  description: 'Your comprehensive travel companion ensuring tourist safety through location tracking, geofencing, real-time alerts, and smart trip planning.',
  keywords: 'safe travel, tourist safety, travel assistance, location tracking, emergency alerts, trip planning',
  authors: [{ name: 'Smart Tourist Platform Team' }]
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3b82f6'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full antialiased`}>
        <Providers>
          <div className="min-h-screen bg-gray-50 flex">
            {/* Global Sidebar */}
            <div className="flex-shrink-0 relative">
              <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <Header />
              
              {/* Main Content */}
              <main className="flex-1 px-6 py-8">
                {children}
              </main>
            </div>

            {/* Emergency Panic Button */}
            <EmergencyPanicButton />
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
