'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Shield, Download, QrCode, Eye, EyeOff, Copy, Check } from 'lucide-react'
import { DigitalID, User } from '@/types'
import { generateDigitalId } from '@/lib/utils'
import { toast } from 'react-hot-toast'

interface DigitalIDProps {
  user: User
  onIDGenerated?: (digitalID: DigitalID) => void
}

export function DigitalIDComponent({ user, onIDGenerated }: DigitalIDProps) {
  const [digitalID, setDigitalID] = useState<DigitalID | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const [copied, setCopied] = useState(false)
  const [uploadedDocuments, setUploadedDocuments] = useState<File[]>([])

  useEffect(() => {
    // In a real app, load existing digital ID from Firebase
    loadExistingDigitalID()
  }, [user])

  const loadExistingDigitalID = async () => {
    // Mock loading existing digital ID
    const mockID: DigitalID = {
      id: 'dig_id_123',
      userId: user.uid,
      digitalId: 'TST12345',
      documentHash: 'sha256:a1b2c3d4e5f6789012345678901234567890abcdef',
      documentType: 'PASSPORT',
      issuedAt: new Date('2024-01-15'),
      expiresAt: new Date('2025-01-15'),
      isVerified: true,
      blockchainHash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef12',
      qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
    }
    
    // Always show the digital ID for demonstration
    setDigitalID(mockID)
  }

  const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    const validFiles = files.filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'application/pdf']
      const maxSize = 5 * 1024 * 1024 // 5MB
      
      if (!validTypes.includes(file.type)) {
        toast.error(`${file.name} is not a valid file type. Please upload JPEG, PNG, or PDF files.`)
        return false
      }
      
      if (file.size > maxSize) {
        toast.error(`${file.name} is too large. Please upload files smaller than 5MB.`)
        return false
      }
      
      return true
    })
    
    setUploadedDocuments(prev => [...prev, ...validFiles])
    
    if (validFiles.length > 0) {
      toast.success(`${validFiles.length} document(s) uploaded successfully`)
    }
  }

  const generateDigitalID = async () => {
    if (uploadedDocuments.length === 0) {
      toast.error('Please upload at least one document before generating your Digital ID')
      return
    }

    setIsGenerating(true)

    try {
      // Simulate document verification process
      await new Promise(resolve => setTimeout(resolve, 3000))

      const newDigitalID: DigitalID = {
        id: `dig_id_${Date.now()}`,
        userId: user.uid,
        digitalId: generateDigitalId(),
        documentHash: generateDocumentHash(uploadedDocuments[0]),
        documentType: getDocumentType(uploadedDocuments[0]),
        issuedAt: new Date(),
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
        isVerified: true,
        blockchainHash: generateBlockchainHash(),
        qrCode: generateQRCode()
      }

      setDigitalID(newDigitalID)
      onIDGenerated?.(newDigitalID)
      toast.success('Digital ID generated successfully!')

    } catch (error) {
      console.error('Digital ID generation error:', error)
      toast.error('Failed to generate Digital ID. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const generateDocumentHash = (file: File): string => {
    // In a real app, this would generate a cryptographic hash
    return `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  const getDocumentType = (file: File): 'AADHAAR' | 'PASSPORT' | 'DRIVING_LICENSE' => {
    // In a real app, this would be determined by document analysis
    const fileName = file.name.toLowerCase()
    if (fileName.includes('aadhaar')) return 'AADHAAR'
    if (fileName.includes('passport')) return 'PASSPORT'
    return 'DRIVING_LICENSE'
  }

  const generateBlockchainHash = (): string => {
    // In a real app, this would be a blockchain transaction hash
    return `0x${Math.random().toString(16).substr(2, 40)}`
  }

  const generateQRCode = (): string => {
    // In a real app, this would generate a QR code with the digital ID data
    return `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==`
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast.success('Copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Failed to copy to clipboard')
    }
  }

  const downloadDigitalID = () => {
    if (!digitalID) return

    // Create a downloadable version of the digital ID
    const data = {
      digitalId: digitalID.digitalId,
      issuedAt: digitalID.issuedAt.toISOString(),
      expiresAt: digitalID.expiresAt?.toISOString(),
      blockchainHash: digitalID.blockchainHash,
      verified: digitalID.isVerified
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `digital-id-${digitalID.digitalId}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast.success('Digital ID downloaded successfully!')
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      {!digitalID ? (
        // Document Upload and ID Generation
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary-600" />
                <span>Generate Your Digital Tourist ID</span>
              </CardTitle>
              <CardDescription>
                Upload your identity documents to create a secure, blockchain-verified digital ID
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Upload Identity Documents</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleDocumentUpload}
                    className="hidden"
                    id="document-upload"
                  />
                  <label
                    htmlFor="document-upload"
                    className="cursor-pointer flex flex-col items-center space-y-2"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Click to upload documents</p>
                      <p className="text-xs text-gray-500">JPEG, PNG, or PDF files up to 5MB</p>
                    </div>
                  </label>
                </div>

                {uploadedDocuments.length > 0 && (
                  <div className="mt-4">
                    <h5 className="font-medium text-gray-900 mb-2">Uploaded Documents:</h5>
                    <div className="space-y-2">
                      {uploadedDocuments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Shield className="w-4 h-4 text-primary-600" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{file.name}</p>
                              <p className="text-xs text-gray-500">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => setUploadedDocuments(prev => prev.filter((_, i) => i !== index))}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-2">Security Features:</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• End-to-end encryption for document storage</li>
                  <li>• Blockchain verification for tamper-proof records</li>
                  <li>• GDPR compliant data handling</li>
                  <li>• Secure QR code for instant verification</li>
                </ul>
              </div>

              <Button
                onClick={generateDigitalID}
                loading={isGenerating}
                disabled={uploadedDocuments.length === 0}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3"
              >
                {isGenerating ? 'Generating Digital ID...' : 'Generate Digital ID'}
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        // Display Digital ID
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-success-600" />
                <span>Your Digital Tourist ID</span>
              </CardTitle>
              <CardDescription>
                Your secure, blockchain-verified identification for seamless travel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* ID Display */}
              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-6 border border-primary-200">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary-900">
                      {digitalID.digitalId}
                    </h3>
                    <p className="text-sm text-primary-700">
                      Digital Tourist ID
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      digitalID.isVerified 
                        ? 'bg-success-100 text-success-800' 
                        : 'bg-warning-100 text-warning-800'
                    }`}>
                      {digitalID.isVerified ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-1">Issued</p>
                    <p className="font-semibold text-gray-900 text-sm">{formatDate(digitalID.issuedAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-1">Expires</p>
                    <p className="font-semibold text-gray-900 text-sm">
                      {digitalID.expiresAt ? formatDate(digitalID.expiresAt) : 'Never'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-1">Document Type</p>
                    <p className="font-semibold text-gray-900 text-sm">{digitalID.documentType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-1">Blockchain Hash</p>
                    <div className="flex items-center space-x-2">
                      <p className="font-mono text-sm text-gray-900 truncate font-medium">{digitalID.blockchainHash}</p>
                      <button
                        onClick={() => copyToClipboard(digitalID.blockchainHash || '')}
                        className="text-gray-500 hover:text-gray-700 flex-shrink-0"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR Code */}
              <div className="text-center">
                <div className="inline-block p-4 bg-white rounded-lg border border-gray-200">
                  {showQRCode ? (
                    <div className="space-y-2">
                      <img 
                        src={digitalID.qrCode} 
                        alt="Digital ID QR Code" 
                        className="w-32 h-32 mx-auto"
                      />
                      <p className="text-xs text-gray-500">
                        Scan to verify Digital ID
                      </p>
                    </div>
                  ) : (
                    <div className="w-32 h-32 bg-gray-100 rounded flex items-center justify-center">
                      <QrCode className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                </div>
                
                <div className="mt-4">
                  <Button
                    onClick={() => setShowQRCode(!showQRCode)}
                    variant="outline"
                    size="sm"
                  >
                    {showQRCode ? (
                      <>
                        <EyeOff className="w-4 h-4 mr-2" />
                        Hide QR Code
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 mr-2" />
                        Show QR Code
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={downloadDigitalID}
                  variant="outline"
                  className="flex-1"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download ID
                </Button>
                <Button
                  onClick={() => copyToClipboard(digitalID.digitalId)}
                  variant="outline"
                  className="flex-1"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy ID
                </Button>
              </div>

              {/* Security Information */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-2">Security Verified</h5>
                <p className="text-sm text-green-800">
                  Your Digital ID is secured with blockchain technology and can be verified 
                  by authorities and service providers instantly using the QR code.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
