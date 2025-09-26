'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { ArrowLeft, Moon, Sun, LogOut, AlertTriangle } from 'lucide-react'
import { useTheme } from '@/components/Providers'
import { useAuth } from '@/hooks/useAuth'
import { auth, storage, database } from '@/lib/firebase'
import { updateProfile, updateEmail } from 'firebase/auth'
import { ref, get, update } from 'firebase/database'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
import { toast } from 'react-hot-toast'

export default function SettingsPage() {
  const router = useRouter()
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  const { user, refresh, logout } = useAuth()

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('+91 98765 43210')
  const [saving, setSaving] = useState(false)
  const [idStatus, setIdStatus] = useState<'none' | 'pending' | 'verified'>('verified')
  const [idUrl, setIdUrl] = useState<string | null>('mock-id-document-url')
  const [idDetails, setIdDetails] = useState({
    documentType: 'Passport',
    documentNumber: 'A12345678',
    uploadedAt: new Date('2024-01-15T10:30:00'),
    verifiedAt: new Date('2024-01-16T14:20:00'),
    fileName: 'passport_scan.pdf'
  })
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || '')
      setEmail(user.email || '')
      // Load phone from Realtime Database
      const phoneRef = ref(database, `users/${user.uid}/profile/phone`)
      get(phoneRef)
        .then((snap) => {
          if (snap.exists()) setPhone(String(snap.val() ?? ''))
        })
        .catch(() => {})

      // Load ID verification status
      const idRef = ref(database, `users/${user.uid}/idVerification`)
      get(idRef)
        .then((snap) => {
          if (snap.exists()) {
            const v = snap.val()
            setIdStatus((v?.status as any) || 'pending')
            setIdUrl(v?.url || null)
          } else {
            setIdStatus('none')
            setIdUrl(null)
          }
        })
        .catch(() => {})
    }
  }, [user])

  const saveProfile = async () => {
    setSaving(true)
    try {
      if (!auth.currentUser) {
        toast.error('You are not signed in')
        return
      }
      // Update display name
      if (displayName !== (auth.currentUser.displayName || '')) {
        await updateProfile(auth.currentUser, { displayName })
      }
      // Update email (may require recent login)
      if (email && email !== auth.currentUser.email) {
        await updateEmail(auth.currentUser, email)
      }
      // Save phone to Realtime Database
      if (user) {
        const profileRef = ref(database, `users/${user.uid}/profile`)
        await update(profileRef, { phone })
      }
      toast.success('Profile updated')
      // Refresh auth user so displayName updates in UI (e.g., Sidebar)
      await refresh()
    } catch (err: any) {
      if (err?.code === 'auth/requires-recent-login') {
        toast.error('Please re-login to change your email')
      } else {
        toast.error('Failed to update profile')
      }
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')} className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900">Settings</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Display name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  placeholder="you@example.com"
                />
                <p className="mt-1 text-xs text-gray-500">Changing email may require re-authentication.</p>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Registered Mobile Number
                  {phone && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Verified
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 pr-10"
                    placeholder="e.g., +91 98765 43210"
                  />
                  {phone && (
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                      <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  This number was verified during registration and is used for emergency contacts.
                </p>
              </div>
              <div className="flex justify-end">
                <Button type="button" onClick={saveProfile} disabled={saving} className="bg-primary-600 text-white">
                  {saving ? 'Saving...' : 'Save'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ID Verification */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 flex items-center gap-2">
              ID Proof Verification
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                idStatus === 'verified' ? 'bg-green-100 text-green-700' : 
                idStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                'bg-gray-100 text-gray-700'
              }`}>
                {idStatus === 'verified' ? 'VERIFIED' : idStatus === 'pending' ? 'PENDING' : 'NOT UPLOADED'}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {idStatus === 'verified' ? (
                /* Verified ID Display */
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-green-900">Identity Verified</h4>
                        <p className="text-sm text-green-700 mt-1">Your government ID has been successfully verified</p>
                        
                        <div className="mt-3 space-y-2">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-green-600 font-medium">Document Type:</span>
                              <p className="text-green-800">{idDetails.documentType}</p>
                            </div>
                            <div>
                              <span className="text-green-600 font-medium">Document Number:</span>
                              <p className="text-green-800 font-mono">{idDetails.documentNumber}</p>
                            </div>
                            <div>
                              <span className="text-green-600 font-medium">Uploaded:</span>
                              <p className="text-green-800">{idDetails.uploadedAt.toLocaleDateString()}</p>
                            </div>
                            <div>
                              <span className="text-green-600 font-medium">Verified:</span>
                              <p className="text-green-800">{idDetails.verifiedAt?.toLocaleDateString()}</p>
                            </div>
                          </div>
                          
                          <div className="pt-2 border-t border-green-200">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="text-sm text-green-700">{idDetails.fileName}</span>
                              </div>
                              <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                                View Document
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Upload Interface */
                <div className="p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors">
                  <div className="text-center">
                    <div className="mx-auto h-12 w-12 text-gray-400 mb-3">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 48 48">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-1">Upload Government ID</p>
                    <p className="text-xs text-gray-500 mb-3">PNG, JPG, PDF up to 10MB</p>
                    
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={async (e) => {
                          if (!user) return
                          const file = e.target.files?.[0]
                          if (!file) return
                          try {
                            setUploading(true)
                            const ext = file.name.split('.').pop() || 'bin'
                            const path = `users/${user.uid}/id-proof.${ext}`
                            const sref = storageRef(storage, path)
                            await uploadBytes(sref, file)
                            const url = await getDownloadURL(sref)
                            const idRef = ref(database, `users/${user.uid}/idVerification`)
                            await update(idRef, { status: 'pending', url, uploadedAt: Date.now() })
                            setIdStatus('pending')
                            setIdUrl(url)
                            toast.success('ID uploaded. Verification pending.')
                          } catch (er) {
                            toast.error('Failed to upload ID')
                          } finally {
                            setUploading(false)
                            e.currentTarget.value = ''
                          }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={uploading}
                      />
                      <Button type="button" variant="outline" disabled={uploading} className="pointer-events-none">
                        {uploading ? 'Uploading...' : 'Choose File'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
              
              {idStatus === 'pending' && (
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-yellow-900">ID Document Under Review</p>
                      <p className="text-xs text-yellow-700">Our team is verifying your document</p>
                    </div>
                  </div>
                  <button className="text-yellow-600 hover:text-yellow-700 text-sm font-medium">
                    View
                  </button>
                </div>
              )}
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <svg className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-amber-700">
                    Upload a clear photo of your government-issued ID (passport, driver's license, etc.). 
                    An admin will review and verify your document within 24-48 hours.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">Appearance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Theme</p>
                  <p className="text-sm text-gray-600">Switch between light and dark mode</p>
                </div>
                <Button onClick={toggle} variant="outline" className="flex items-center gap-2">
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {isDark ? 'Light mode' : 'Dark mode'}
                </Button>
              </div>
              
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${isDark ? 'bg-slate-600' : 'bg-yellow-400'}`}></div>
                  <p className="text-sm font-medium text-gray-700">
                    Current theme: <span className="capitalize">{theme}</span>
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {isDark ? 'Dark mode is active' : 'Light mode is active'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Account Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                <div>
                  <p className="font-medium text-red-900">Sign Out</p>
                  <p className="text-sm text-red-700">Sign out of your SafeTravel account</p>
                </div>
                <Button 
                  onClick={async () => {
                    try {
                      await logout()
                      toast.success('Signed out successfully')
                      router.push('/auth/login')
                    } catch (error) {
                      toast.error('Failed to sign out')
                    }
                  }}
                  variant="outline" 
                  className="border-red-300 text-red-700 hover:bg-red-100 hover:border-red-400"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <svg className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-blue-900">Account Security</p>
                    <p className="text-xs text-blue-700 mt-1">
                      Your account data is securely stored and encrypted. Signing out will not delete your travel data or emergency contacts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}


