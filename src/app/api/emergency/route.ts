import { NextRequest, NextResponse } from 'next/server'
import { EmergencyAlert, Location } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { timestamp, location, userId, type }: {
      timestamp: string
      location: Location
      userId: string
      type: string
    } = body

    // Validate required fields
    if (!timestamp || !location || !userId || !type) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields',
          message: 'Please provide timestamp, location, userId, and type'
        },
        { status: 400 }
      )
    }

    // Validate location data
    if (!location.latitude || !location.longitude) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid location data',
          message: 'Please provide valid latitude and longitude'
        },
        { status: 400 }
      )
    }

    // Create emergency alert
    const emergencyAlert: EmergencyAlert = {
      id: `emergency_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      type: type as any,
      severity: type === 'PANIC_BUTTON' ? 'CRITICAL' : 'HIGH',
      message: generateEmergencyMessage(type, location),
      location,
      timestamp: new Date(timestamp),
      status: 'SENT',
      recipients: {
        emergencyContacts: [], // Will be populated from user data
        authorities: ['police', 'medical', 'tourism'] // Default authorities
      }
    }

    // In a real application, you would:
    // 1. Save to Firebase Realtime Database
    // 2. Send SMS notifications to emergency contacts
    // 3. Send email alerts to authorities
    // 4. Trigger push notifications
    // 5. Log the emergency for analytics

    // For now, we'll simulate the process
    console.log('Emergency Alert Created:', emergencyAlert)

    // Simulate sending notifications
    await simulateNotificationDispatch(emergencyAlert)

    // Return success response
    return NextResponse.json({
      success: true,
      data: {
        alertId: emergencyAlert.id,
        status: 'SENT',
        message: 'Emergency alert has been sent to authorities and emergency contacts',
        timestamp: new Date().toISOString()
      },
      message: 'Emergency alert processed successfully'
    })

  } catch (error) {
    console.error('Emergency API Error:', error)
    
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'Failed to process emergency alert. Please try again or contact emergency services directly.'
      },
      { status: 500 }
    )
  }
}

function generateEmergencyMessage(type: string, location: Location): string {
  const baseMessage = `Emergency alert triggered at ${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`
  
  switch (type) {
    case 'PANIC_BUTTON':
      return `${baseMessage}. Tourist has activated panic button and requires immediate assistance.`
    case 'ANOMALY_DETECTION':
      return `${baseMessage}. Unusual activity detected that may indicate distress.`
    case 'GEOFENCE_ALERT':
      return `${baseMessage}. Tourist has entered a high-risk area.`
    case 'MANUAL':
      return `${baseMessage}. Manual emergency alert triggered by tourist.`
    default:
      return `${baseMessage}. Emergency situation reported.`
  }
}

async function simulateNotificationDispatch(alert: EmergencyAlert): Promise<void> {
  // Simulate API calls to notification services
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
  
  // Simulate SMS notification
  console.log(`SMS Alert sent to emergency contacts for user ${alert.userId}`)
  await delay(100)
  
  // Simulate email notification
  console.log(`Email Alert sent to authorities for emergency ${alert.id}`)
  await delay(100)
  
  // Simulate push notification
  console.log(`Push notification sent to user ${alert.userId}`)
  await delay(100)
  
  // In production, you would integrate with:
  // - Twilio for SMS
  // - SendGrid/Mailgun for emails
  // - Firebase Cloud Messaging for push notifications
  // - Webhook calls to emergency services APIs
}
