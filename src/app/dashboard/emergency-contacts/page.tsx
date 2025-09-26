'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ArrowLeft, UserPlus, Phone, Mail, Users } from 'lucide-react'
import type { EmergencyContact } from '@/types'
import { loadContacts as loadStoredContacts, saveContacts } from '@/lib/contacts'
import { addNotification } from '@/lib/notifications'

export default function EmergencyContactsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [contacts, setContacts] = useState<EmergencyContact[]>([])
  const [form, setForm] = useState({ name: '', phone: '', email: '', relationship: '', isPrimary: false })

  useEffect(() => {
    if (!loading && !user) router.push('/auth/login')
    if (user) loadContactsList()
  }, [user, loading, router])

  const loadContactsList = () => {
    if (!user) return
    const existing = loadStoredContacts(user.uid)
    setContacts(existing)
  }

  const addContact = () => {
    if (!form.name || !form.phone) return
    const newC: EmergencyContact = {
      id: `c_${Date.now()}`,
      name: form.name,
      phone: form.phone,
      email: form.email,
      relationship: form.relationship || 'Friend',
      isPrimary: form.isPrimary
    }
    setContacts(prev => {
      const updated = form.isPrimary ? prev.map(c => ({ ...c, isPrimary: false })) : prev
      const next = [newC, ...updated]
      if (user) saveContacts(user.uid, next)
      addNotification({ title: 'Contact saved', message: `${newC.name} (${newC.phone})`, type: 'SUCCESS' })
      return next
    })
    setForm({ name: '', phone: '', email: '', relationship: '', isPrimary: false })
  }

  const removeContact = (id: string) => {
    setContacts(prev => {
      const next = prev.filter(c => c.id !== id)
      if (user) saveContacts(user.uid, next)
      const removed = prev.find(c => c.id === id)
      if (removed && !removed.isSystem) addNotification({ title: 'Contact removed', message: `${removed.name}`, type: 'WARNING' })
      return next
    })
  }

  const setPrimary = (id: string) => {
    setContacts(prev => {
      const next = prev.map(c => ({ ...c, isPrimary: c.id === id }))
      if (user) saveContacts(user.uid, next)
      return next
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')} className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-3">
            <Users className="h-6 w-6 text-primary-600" />
            <h1 className="text-xl font-bold text-gray-900">Emergency Contacts</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-primary-600" /> Add Contact
              </CardTitle>
              <CardDescription>Contacts will receive alerts when you hit panic</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <div className="flex items-center gap-2">
                <div className="relative w-full">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input className="w-full rounded-lg border border-gray-300 px-9 py-2" placeholder="Phone (+91 …)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input className="w-full rounded-lg border border-gray-300 px-9 py-2" placeholder="Email (optional)" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2" placeholder="Relationship (e.g. Brother)" value={form.relationship} onChange={e => setForm({ ...form, relationship: e.target.value })} />
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={form.isPrimary} onChange={e => setForm({ ...form, isPrimary: e.target.checked })} />
                Set as primary contact
              </label>
              <Button onClick={addContact} className="w-full bg-primary-600 text-white">Save Contact</Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Saved Contacts</CardTitle>
              <CardDescription>Tap star to mark primary; primary gets alerts first</CardDescription>
            </CardHeader>
            <CardContent>
              {contacts.length === 0 ? (
                <p className="text-gray-500">No contacts added yet.</p>
              ) : (
                <div className="space-y-3">
                  {contacts.map(c => (
                    <div key={c.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3">
                      <div>
                        <p className="font-medium text-gray-900">{c.name} {c.isPrimary && <span className="ml-2 rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800">Primary</span>}</p>
                        <p className="text-sm text-gray-600">{c.phone} {c.email && <span className="ml-2 text-gray-400">• {c.email}</span>}</p>
                        <p className="text-xs text-gray-500">{c.relationship}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => setPrimary(c.id)} disabled={c.isSystem}>Make Primary</Button>
                        <Button size="sm" variant="danger" onClick={() => removeContact(c.id)} disabled={c.isSystem}>Remove</Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}


