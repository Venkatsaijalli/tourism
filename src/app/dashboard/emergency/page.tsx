'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { AlertTriangle, ArrowLeft, Contact, User } from 'lucide-react'
import { EmergencyPanicButton } from '@/components/EmergencyPanicButton'
import { loadEmergencyProfile, saveEmergencyProfile, type EmergencyProfile } from '@/lib/emergencyProfile'
import { addNotification } from '@/lib/notifications'

export default function EmergencySetupPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [profile, setProfile] = useState<EmergencyProfile>({ fullName: '', bloodType: 'O+', allergies: '', medications: '', medicalNotes: '' })

  useEffect(() => {
    if (!loading && !user) router.push('/auth/login')
    if (user) {
      const existing = loadEmergencyProfile(user.uid)
      if (existing) setProfile(existing)
    }
  }, [user, loading, router])

  const save = () => {
    if (!user) return
    saveEmergencyProfile(user.uid, profile)
    addNotification({ title: 'Emergency profile updated', message: `${profile.fullName} • ${profile.bloodType}`, type: 'SUCCESS' })
  }

  if (loading || !user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')} className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-6 w-6 text-primary-600" />
            <h1 className="text-xl font-bold text-gray-900">Emergency Setup</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Contact className="h-5 w-5 text-primary-600" /> Emergency Profile</CardTitle>
              <CardDescription>Information shown to responders during emergencies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Full name</label>
                <input className="w-full rounded-lg border border-gray-300 px-3 py-2" value={profile.fullName} onChange={e => setProfile({ ...profile, fullName: e.target.value })} placeholder="Your name" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Blood type</label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2" value={profile.bloodType} onChange={e => setProfile({ ...profile, bloodType: e.target.value as EmergencyProfile['bloodType'] })}>
                  {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Allergies</label>
                <input className="w-full rounded-lg border border-gray-300 px-3 py-2" value={profile.allergies} onChange={e => setProfile({ ...profile, allergies: e.target.value })} placeholder="e.g., Penicillin" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Medications</label>
                <input className="w-full rounded-lg border border-gray-300 px-3 py-2" value={profile.medications} onChange={e => setProfile({ ...profile, medications: e.target.value })} placeholder="e.g., Metformin" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Notes</label>
                <textarea className="w-full rounded-lg border border-gray-300 px-3 py-2" rows={3} value={profile.medicalNotes} onChange={e => setProfile({ ...profile, medicalNotes: e.target.value })} placeholder="Additional medical notes" />
              </div>
              <div className="flex justify-end">
                <Button onClick={save} className="bg-primary-600 text-white">Save</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User className="h-5 w-5 text-primary-600" /> Quick Actions</CardTitle>
              <CardDescription>Test emergency panic and manage contacts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Button variant="outline" onClick={() => router.push('/dashboard/emergency-contacts')}>Manage Contacts</Button>
              </div>
              <p className="mb-2 text-sm text-gray-600">Hold the red button for 5 seconds to trigger an alert.</p>
              <EmergencyPanicButton />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}


