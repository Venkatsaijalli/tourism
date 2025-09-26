'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Bell, ArrowLeft, Trash2 } from 'lucide-react'
import { getNotifications, clearNotifications, type AppNotification } from '@/lib/notifications'

export default function NotificationsPage() {
  const router = useRouter()
  const [items, setItems] = useState<AppNotification[]>([])

  const load = () => setItems(getNotifications())

  useEffect(() => { load() }, [])

  const clearAll = () => { clearNotifications(); load() }

  const badge = (t: AppNotification['type']) => ({
    INFO: 'bg-blue-100 text-blue-800',
    SUCCESS: 'bg-green-100 text-green-800',
    WARNING: 'bg-yellow-100 text-yellow-800',
    ERROR: 'bg-red-100 text-red-800'
  }[t])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')} className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-3">
            <Bell className="h-6 w-6 text-primary-600" />
            <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
          </div>
          <div className="ml-auto">
            <Button variant="outline" size="sm" onClick={clearAll}>
              <Trash2 className="mr-2 h-4 w-4" /> Clear All
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent</CardTitle>
          </CardHeader>
          <CardContent>
            {items.length === 0 ? (
              <p className="text-center text-gray-500">No notifications yet.</p>
            ) : (
              <div className="space-y-3">
                {items.map(n => (
                  <div key={n.id} className="flex items-start justify-between rounded-lg border border-gray-200 bg-white p-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${badge(n.type)}`}>{n.type}</span>
                        <span className="text-sm font-medium text-gray-900">{n.title}</span>
                      </div>
                      <p className="text-sm text-gray-600">{n.message}</p>
                      <p className="text-xs text-gray-400">{new Date(n.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}


