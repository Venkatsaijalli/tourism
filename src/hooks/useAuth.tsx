import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { User, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut } from 'firebase/auth'
import { auth, googleProvider } from '@/lib/firebase'
import { toast } from 'react-hot-toast'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: () => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = async () => {
    try {
      if (auth?.currentUser) {
        await auth.currentUser.reload()
        setUser(auth.currentUser)
      }
    } catch (e) {
      console.error('Failed to refresh user', e)
    }
  }

  useEffect(() => {
    // If Firebase isn't configured, skip auth subscription to avoid runtime errors
    if (!auth) {
      setLoading(false)
      return
    }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const login = async () => {
    try {
      setLoading(true)
      if (!auth) throw new Error('Auth is not configured. Add Firebase env vars.')
      await signInWithPopup(auth, googleProvider)
      toast.success('Successfully signed in!')
    } catch (error: any) {
      // Fallback for browsers/environments that block popups
      const code = error?.code as string | undefined
      if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
        try {
          toast('Popup blocked by the browser. Redirecting to sign in...', { icon: '↗️' })
          await signInWithRedirect(auth!, googleProvider)
          return
        } catch (redirectErr) {
          console.error('Redirect sign-in failed:', redirectErr)
        }
      }
      console.error('Login error:', error)
      toast.error('Failed to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      if (!auth) return
      await signOut(auth)
      toast.success('Successfully signed out!')
    } catch (error: any) {
      console.error('Logout error:', error)
      toast.error('Failed to sign out. Please try again.')
    }
  }

  const value = {
    user,
    loading,
    login,
    logout,
    refresh
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
