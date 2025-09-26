'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Shield, Map, AlertTriangle, Phone, Upload, CheckCircle, ArrowLeft, ArrowRight, Users, UserCheck } from 'lucide-react'
import { toast } from 'react-hot-toast'

type LoginStep = 'user-type' | 'welcome' | 'google-auth' | 'phone-verification' | 'id-verification' | 'complete'
type UserType = 'traveler' | 'authority'

export default function LoginPage() {
  const { user, loading, login } = useAuth()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<LoginStep>('user-type')
  const [userType, setUserType] = useState<UserType | null>(null)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [isVerifyingPhone, setIsVerifyingPhone] = useState(false)
  const [isUploadingId, setIsUploadingId] = useState(false)
  const [uploadedIdFile, setUploadedIdFile] = useState<File | null>(null)
  const [tempUser, setTempUser] = useState<any>(null)

  useEffect(() => {
    if (user && currentStep === 'complete') {
      router.push('/dashboard')
    }
  }, [user, router, currentStep])

  if (loading && currentStep === 'user-type') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (user && currentStep === 'complete') {
    return null // Will redirect to dashboard
  }

  const handleGoogleLogin = async () => {
    try {
      await login()
      // After successful login, determine next step based on user type
      if (userType === 'authority') {
        // Authorities skip phone/ID verification and go straight to completion
        setCurrentStep('complete')
        toast.success('Authority login successful!')
        setTimeout(() => {
          router.push('/dashboard')
        }, 1500)
      } else {
        // Travelers go through full verification process
        setCurrentStep('phone-verification')
        toast.success('Google authentication successful!')
      }
    } catch (error) {
      toast.error('Google login failed. Please try again.')
    }
  }

  const handlePhoneVerification = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error('Please enter a valid phone number')
      return
    }

    setIsVerifyingPhone(true)
    try {
      // Simulate sending OTP
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('OTP sent to your phone!')
      setCurrentStep('id-verification')
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.')
    } finally {
      setIsVerifyingPhone(false)
    }
  }

  const handleIdUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const validTypes = ['image/jpeg', 'image/png', 'application/pdf']
    const maxSize = 5 * 1024 * 1024 // 5MB

    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a valid ID document (JPEG, PNG, or PDF)')
      return
    }

    if (file.size > maxSize) {
      toast.error('File size must be less than 5MB')
      return
    }

    setIsUploadingId(true)
    try {
      // Simulate ID verification
      await new Promise(resolve => setTimeout(resolve, 3000))
      setUploadedIdFile(file)
      toast.success('ID document uploaded and verified!')
      setCurrentStep('complete')
      
      // Complete the registration process
      setTimeout(() => {
        router.push('/dashboard')
      }, 1500)
    } catch (error) {
      toast.error('ID verification failed. Please try again.')
    } finally {
      setIsUploadingId(false)
    }
  }

  const renderStepIndicator = () => {
    const steps = userType === 'authority' 
      ? ['user-type', 'welcome', 'google-auth', 'complete']
      : ['user-type', 'welcome', 'google-auth', 'phone-verification', 'id-verification', 'complete']
    
    return (
      <div className="flex items-center justify-center space-x-2 mb-6">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium ${
              currentStep === step ? 'bg-primary-600 text-white' :
              steps.indexOf(currentStep) > index ? 'bg-green-500 text-white' :
              'bg-gray-200 text-gray-500'
            }`}>
              {steps.indexOf(currentStep) > index ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                index + 1
              )}
            </div>
            {index < steps.length - 1 && <div className="w-8 h-px bg-gray-300 mx-1"></div>}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              SafeTravel
            </h1>
          </div>
        </div>

        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            {renderStepIndicator()}

            {/* User Type Selection Step */}
            {currentStep === 'user-type' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Role</h2>
                  <p className="text-gray-600">Select how you want to access SafeTravel</p>
                </div>

                <div className="space-y-4">
                  <div 
                    onClick={() => setUserType('traveler')}
                    className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      userType === 'traveler' 
                        ? 'border-blue-500 bg-blue-50 shadow-md' 
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${
                        userType === 'traveler' ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                        <Users className={`w-6 h-6 ${
                          userType === 'traveler' ? 'text-blue-600' : 'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">I'm a Traveler</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Access safety features, trip planning, location tracking, and emergency services
                        </p>
                        <div className="text-xs text-gray-500">
                          • Real-time location sharing
                          • Emergency panic button
                          • Trip planning tools
                          • Digital ID verification
                        </div>
                      </div>
                      {userType === 'traveler' && (
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>

                  <div 
                    onClick={() => setUserType('authority')}
                    className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      userType === 'authority' 
                        ? 'border-green-500 bg-green-50 shadow-md' 
                        : 'border-gray-200 hover:border-green-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${
                        userType === 'authority' ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        <UserCheck className={`w-6 h-6 ${
                          userType === 'authority' ? 'text-green-600' : 'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">I'm an Authority</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Monitor tourist activities, respond to emergencies, and manage safety protocols
                        </p>
                        <div className="text-xs text-gray-500">
                          • Emergency response dashboard
                          • Tourist monitoring
                          • Safety zone management
                          • Incident reporting
                        </div>
                      </div>
                      {userType === 'authority' && (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => setCurrentStep('welcome')}
                  disabled={!userType}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-3"
                >
                  Continue as {userType === 'traveler' ? 'Traveler' : userType === 'authority' ? 'Authority' : '...'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {/* Welcome Step */}
            {currentStep === 'welcome' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome {userType === 'authority' ? 'Authority' : 'Traveler'}
                  </h2>
                  <p className="text-gray-600">
                    {userType === 'authority' 
                      ? 'Access your emergency response and monitoring dashboard'
                      : 'Your comprehensive travel safety companion'
                    }
                  </p>
                </div>

                <div className="space-y-4">
                  {userType === 'traveler' ? (
                    <>
                      <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                        <Map className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-blue-900">Real-time Location Tracking</h4>
                          <p className="text-sm text-blue-700">Share your location with emergency contacts</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                        <AlertTriangle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-green-900">Emergency Alerts</h4>
                          <p className="text-sm text-green-700">Get instant notifications about high-risk areas</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                        <Shield className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-purple-900">Secure Digital ID</h4>
                          <p className="text-sm text-purple-700">Blockchain-secured identification for travel</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-red-900">Emergency Response</h4>
                          <p className="text-sm text-red-700">Monitor and respond to tourist emergencies</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
                        <Map className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-orange-900">Tourist Monitoring</h4>
                          <p className="text-sm text-orange-700">Track tourist locations and safety status</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                        <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-blue-900">Safety Management</h4>
                          <p className="text-sm text-blue-700">Manage safety zones and incident reports</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={() => setCurrentStep('google-auth')}
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-3"
                  >
                    Continue with Google
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  
                  <Button 
                    onClick={() => setCurrentStep('user-type')}
                    variant="outline"
                    className="w-full"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Change Role
                  </Button>
                </div>
              </div>
            )}

            {/* Google Auth Step */}
            {currentStep === 'google-auth' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in with Google</h2>
                  <p className="text-gray-600">We use Google for secure authentication</p>
                </div>

                <Button 
                  onClick={handleGoogleLogin}
                  className="w-full bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 py-3"
                  loading={loading}
                >
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC04" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </Button>

                <Button 
                  onClick={() => setCurrentStep('welcome')}
                  variant="outline"
                  className="w-full"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </div>
            )}

            {/* Phone Verification Step */}
            {currentStep === 'phone-verification' && (
              <div className="space-y-6">
                <div className="text-center">
                  <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Verify Your Phone Number</h2>
                  <p className="text-gray-600">We need your phone number for emergency contact purposes</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="flex">
                      <select className="px-3 py-2 border border-gray-300 rounded-l-lg bg-gray-50">
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="flex-1 px-3 py-2 border border-l-0 border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                        maxLength={10}
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handlePhoneVerification}
                    loading={isVerifyingPhone}
                    disabled={!phoneNumber || phoneNumber.length < 10}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
                  >
                    {isVerifyingPhone ? 'Sending OTP...' : 'Send OTP'}
                  </Button>

                  <Button 
                    onClick={() => setCurrentStep('google-auth')}
                    variant="outline"
                    className="w-full"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                </div>
              </div>
            )}

            {/* ID Verification Step */}
            {currentStep === 'id-verification' && (
              <div className="space-y-6">
                <div className="text-center">
                  <Upload className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Upload ID Proof</h2>
                  <p className="text-gray-600">Upload a government-issued ID for verification</p>
                </div>

                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleIdUpload}
                      className="hidden"
                      id="id-upload"
                      disabled={isUploadingId}
                    />
                    <label
                      htmlFor="id-upload"
                      className="cursor-pointer flex flex-col items-center space-y-2"
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Upload className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {isUploadingId ? 'Uploading and verifying...' : 'Click to upload ID document'}
                        </p>
                        <p className="text-xs text-gray-500">JPEG, PNG, or PDF up to 5MB</p>
                      </div>
                    </label>
                  </div>

                  {uploadedIdFile && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-green-900">
                          {uploadedIdFile.name} uploaded successfully
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs text-amber-700">
                      <strong>Accepted documents:</strong> Passport, Driver's License, Aadhaar Card, or any government-issued photo ID
                    </p>
                  </div>

                  <Button 
                    onClick={() => setCurrentStep('phone-verification')}
                    variant="outline"
                    className="w-full"
                    disabled={isUploadingId}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                </div>
              </div>
            )}

            {/* Complete Step */}
            {currentStep === 'complete' && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Welcome to SafeTravel!</h2>
                  <p className="text-gray-600">Your account has been created successfully. Redirecting to dashboard...</p>
                </div>
                <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
              </div>
            )}
          </CardContent>
        </Card>

        {currentStep === 'user-type' && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              By continuing, you agree to our{' '}
              <a href="/terms" className="text-blue-600 hover:text-blue-700 font-medium">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                Privacy Policy
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
