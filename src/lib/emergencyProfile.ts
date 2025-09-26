export type EmergencyProfile = {
  fullName: string
  bloodType: 'A+'|'A-'|'B+'|'B-'|'AB+'|'AB-'|'O+'|'O-'
  allergies?: string
  medications?: string
  medicalNotes?: string
}

const keyForUser = (userId: string) => `app:emergencyProfile:${userId}`

export function loadEmergencyProfile(userId: string): EmergencyProfile | null {
  if (typeof window === 'undefined') return null
  try { const raw = localStorage.getItem(keyForUser(userId)); return raw ? JSON.parse(raw) as EmergencyProfile : null } catch { return null }
}

export function saveEmergencyProfile(userId: string, profile: EmergencyProfile) {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(keyForUser(userId), JSON.stringify(profile)) } catch {}
}


