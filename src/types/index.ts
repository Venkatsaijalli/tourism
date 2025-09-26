// User and Authentication Types
export interface User {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  phoneNumber?: string
  digitalId?: string
  emergencyContacts: EmergencyContact[]
  preferences: UserPreferences
  createdAt: Date
  updatedAt: Date
}

export interface EmergencyContact {
  id: string
  name: string
  phone: string
  email?: string
  relationship: string
  isPrimary: boolean
  isSystem?: boolean
}

export interface UserPreferences {
  language: string
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
  privacy: {
    locationSharing: boolean
    shareWithContacts: boolean
    shareWithAuthorities: boolean
  }
}

// Location and Tracking Types
export interface Location {
  latitude: number
  longitude: number
  accuracy: number
  timestamp: Date
  address?: string
  city?: string
  state?: string
  country?: string
}

export interface Geofence {
  id: string
  name: string
  center: {
    latitude: number
    longitude: number
  }
  radius: number // in meters
  type: 'SAFE' | 'WARNING' | 'DANGER' | 'RESTRICTED'
  description: string
  isActive: boolean
}

export interface LocationAlert {
  id: string
  userId: string
  geofenceId: string
  type: 'ENTER' | 'EXIT'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  message: string
  timestamp: Date
  location: Location
  isRead: boolean
}

// Trip Planning Types
export interface Trip {
  id: string
  userId: string
  title: string
  description?: string
  startDate: Date
  endDate: Date
  destinations: Destination[]
  itinerary: ItineraryItem[]
  budget?: number
  currency: string
  status: 'PLANNING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'
  safetyScore: number
  createdAt: Date
  updatedAt: Date
}

export interface Destination {
  id: string
  name: string
  location: Location
  type: 'CITY' | 'ATTRACTION' | 'HOTEL' | 'RESTAURANT' | 'STATE'
  rating?: number
  safetyRating?: number
  cost?: number
  currency?: string
  description?: string
  images?: string[]
  amenities?: string[]
  attractions?: string[]
}

export interface ItineraryItem {
  id: string
  tripId: string
  destinationId: string
  startTime: Date
  endTime: Date
  activity: string
  cost?: number
  currency?: string
  notes?: string
  transportMode?: 'WALKING' | 'DRIVING' | 'PUBLIC_TRANSPORT' | 'TAXI'
  safetyNotes?: string
}

// Emergency Types
export interface EmergencyAlert {
  id: string
  userId: string
  type: 'PANIC_BUTTON' | 'ANOMALY_DETECTION' | 'GEOFENCE_ALERT' | 'MANUAL'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  message: string
  location: Location
  timestamp: Date
  status: 'SENT' | 'DELIVERED' | 'ACKNOWLEDGED' | 'RESOLVED'
  recipients: {
    emergencyContacts: string[]
    authorities: string[]
  }
  response?: EmergencyResponse
}

export interface EmergencyResponse {
  id: string
  alertId: string
  responderId: string
  responderType: 'POLICE' | 'MEDICAL' | 'TOURISM_OFFICIAL' | 'EMERGENCY_CONTACT'
  message: string
  timestamp: Date
  estimatedArrival?: Date
  status: 'EN_ROUTE' | 'ARRIVED' | 'COMPLETED'
}

// AI and Analytics Types
export interface AnomalyDetection {
  id: string
  userId: string
  type: 'INACTIVITY' | 'ROUTE_DEVIATION' | 'UNUSUAL_PATTERN' | 'SOS_SIGNAL'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  description: string
  detectedAt: Date
  location: Location
  confidence: number // 0-100
  isResolved: boolean
  resolvedAt?: Date
}

export interface SafetyAnalytics {
  userId: string
  period: 'DAILY' | 'WEEKLY' | 'MONTHLY'
  totalAlerts: number
  emergencyAlerts: number
  geofenceAlerts: number
  anomalyDetections: number
  avgSafetyScore: number
  riskAreas: Location[]
  safeAreas: Location[]
  generatedAt: Date
}

// Blog and Content Types
export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  author: string
  tags: string[]
  category: 'SAFETY' | 'TRAVEL_TIPS' | 'DESTINATIONS' | 'TECHNOLOGY' | 'NEWS'
  featuredImage?: string
  isPublished: boolean
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  views: number
  likes: number
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: 'GENERAL' | 'SAFETY' | 'TECHNICAL' | 'BILLING' | 'EMERGENCY'
  tags: string[]
  isPublished: boolean
  order: number
  createdAt: Date
  updatedAt: Date
}

// Admin Types
export interface AdminUser {
  id: string
  email: string
  role: 'SUPER_ADMIN' | 'ADMIN' | 'MODERATOR' | 'SUPPORT'
  permissions: string[]
  isActive: boolean
  createdAt: Date
  lastLogin?: Date
}

export interface SystemAnalytics {
  totalUsers: number
  activeUsers: number
  totalTrips: number
  activeTrips: number
  totalAlerts: number
  emergencyAlerts: number
  avgResponseTime: number // in minutes
  topDestinations: Destination[]
  riskHotspots: Location[]
  generatedAt: Date
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: Date
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Form Types
export interface ContactForm {
  name: string
  email: string
  phone: string
  relationship: string
  isPrimary: boolean
}

export interface TripForm {
  title: string
  description?: string
  startDate: string
  endDate: string
  budget?: number
  currency: string
  destinations: string[]
}

export interface UserProfileForm {
  displayName: string
  phoneNumber?: string
  language: string
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
  privacy: {
    locationSharing: boolean
    shareWithContacts: boolean
    shareWithAuthorities: boolean
  }
}

// Notification Types
export interface Notification {
  id: string
  userId: string
  type: 'SAFETY' | 'TRIP' | 'EMERGENCY' | 'SYSTEM'
  title: string
  message: string
  data?: any
  isRead: boolean
  createdAt: Date
  expiresAt?: Date
}

// Digital ID Types
export interface DigitalID {
  id: string
  userId: string
  digitalId: string // Alphanumeric ID
  documentHash: string
  documentType: 'AADHAAR' | 'PASSPORT' | 'DRIVING_LICENSE'
  issuedAt: Date
  expiresAt?: Date
  isVerified: boolean
  blockchainHash?: string
  qrCode?: string
}

// Language and Localization Types
export interface Language {
  code: string
  name: string
  nativeName: string
  flag: string
  isRTL: boolean
}

export interface Translation {
  key: string
  value: string
  language: string
}
