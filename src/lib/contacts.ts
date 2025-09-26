import type { EmergencyContact } from '@/types'

const keyForUser = (userId: string) => `emergencyContacts:${userId}`

export function loadContacts(userId: string): EmergencyContact[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(keyForUser(userId))
    const userList = raw ? (JSON.parse(raw) as EmergencyContact[]) : []
    const systemDefaults: EmergencyContact[] = [
      { id: 'sys_police', name: 'Police', phone: '100', relationship: 'Emergency', isPrimary: false, isSystem: true },
    { id: 'sys_ambulance', name: 'Ambulance', phone: '108', relationship: 'Emergency', isPrimary: false, isSystem: true },
      { id: 'sys_ems', name: 'Emergency Services', phone: '112', relationship: 'Emergency', isPrimary: false, isSystem: true }
    ]
    const byId = new Map<string, EmergencyContact>([...systemDefaults, ...userList].map(c => [c.id, c]))
    return Array.from(byId.values())
  } catch {
    return []
  }
}

export function saveContacts(userId: string, contacts: EmergencyContact[]) {
  if (typeof window === 'undefined') return
  try {
    const filtered = contacts.filter(c => !c.isSystem)
    localStorage.setItem(keyForUser(userId), JSON.stringify(filtered))
  } catch {}
}

export function contactsCount(userId: string): number {
  return loadContacts(userId).length
}


