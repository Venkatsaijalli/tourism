export type AppNotification = {
  id: string
  title: string
  message: string
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR'
  createdAt: number
}

const key = 'app:notifications'

export function getNotifications(): AppNotification[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}

export function addNotification(n: Omit<AppNotification, 'id' | 'createdAt'>) {
  if (typeof window === 'undefined') return
  const list = getNotifications()
  const full: AppNotification = { id: `${Date.now()}_${Math.random().toString(36).slice(2,8)}`, createdAt: Date.now(), ...n }
  localStorage.setItem(key, JSON.stringify([full, ...list].slice(0, 100)))
}

export function clearNotifications() {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, '[]')
}


