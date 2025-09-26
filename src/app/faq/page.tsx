'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { HelpCircle, Search, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react'
import { FAQ } from '@/types'

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  // Mock FAQ data
  const faqs: FAQ[] = [
    {
      id: 'faq1',
      question: 'How does the location tracking work?',
      answer: 'Our location tracking uses GPS technology to provide real-time location updates. You can enable or disable location sharing at any time through your dashboard. Your location data is encrypted and only shared with your emergency contacts when you choose to do so.',
      category: 'TECHNICAL',
      tags: ['location', 'tracking', 'privacy'],
      isPublished: true,
      order: 1,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq2',
      question: 'What happens when I press the panic button?',
      answer: 'When you press the panic button, an immediate emergency alert is sent to local authorities and your emergency contacts. The alert includes your exact location, timestamp, and a message indicating you need immediate assistance. Response time varies by location but typically ranges from 5-15 minutes.',
      category: 'EMERGENCY',
      tags: ['panic', 'emergency', 'alert'],
      isPublished: true,
      order: 2,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq3',
      question: 'Is my personal information secure?',
      answer: 'Yes, we use end-to-end encryption to protect all your personal data. Your documents are stored securely using blockchain technology, and we comply with GDPR and Indian data protection regulations. We never share your information with third parties without your explicit consent.',
      category: 'PRIVACY',
      tags: ['security', 'privacy', 'data protection'],
      isPublished: true,
      order: 3,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq4',
      question: 'How accurate is the AI trip planning?',
      answer: 'Our AI trip planner uses machine learning algorithms trained on millions of travel data points to provide personalized recommendations. It considers factors like weather, safety ratings, costs, and your preferences to suggest optimal itineraries. Accuracy improves over time as the system learns from user feedback.',
      category: 'TECHNICAL',
      tags: ['AI', 'trip planning', 'recommendations'],
      isPublished: true,
      order: 4,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq5',
      question: 'What languages are supported?',
      answer: 'Our platform supports English and 10+ Indian regional languages including Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, and Odia. You can switch languages at any time through your profile settings.',
      category: 'GENERAL',
      tags: ['languages', 'localization', 'accessibility'],
      isPublished: true,
      order: 5,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq6',
      question: 'How do I add emergency contacts?',
      answer: 'You can add emergency contacts through your dashboard by going to Settings > Emergency Contacts. You can add up to 5 emergency contacts with their names, phone numbers, and relationship to you. These contacts will be notified in case of emergency alerts.',
      category: 'GENERAL',
      tags: ['emergency contacts', 'settings', 'safety'],
      isPublished: true,
      order: 6,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq7',
      question: 'What is a Digital Tourist ID?',
      answer: 'A Digital Tourist ID is a blockchain-secured digital identity that contains your verified travel documents. It can be used for quick verification by authorities, hotels, and other service providers. The ID includes a QR code for instant scanning and verification.',
      category: 'GENERAL',
      tags: ['digital ID', 'blockchain', 'verification'],
      isPublished: true,
      order: 7,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq8',
      question: 'How do geofencing alerts work?',
      answer: 'Geofencing alerts are triggered when you enter or exit predefined areas. We maintain a database of safe zones, warning areas, and high-risk zones. When you cross these boundaries, you receive instant notifications with safety recommendations for that specific area.',
      category: 'SAFETY',
      tags: ['geofencing', 'alerts', 'safety zones'],
      isPublished: true,
      order: 8,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq9',
      question: 'Can I use the app offline?',
      answer: 'Some features like viewing your Digital ID and basic safety information work offline. However, location tracking, emergency alerts, and real-time notifications require an internet connection. We recommend keeping your phone charged and having backup connectivity options.',
      category: 'TECHNICAL',
      tags: ['offline', 'connectivity', 'features'],
      isPublished: true,
      order: 9,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    },
    {
      id: 'faq10',
      question: 'What should I do if I receive a false alert?',
      answer: 'If you receive a false alert, you can dismiss it immediately through the notification. You can also report false positives through the app settings to help improve our alert system. We continuously refine our algorithms to reduce false alerts.',
      category: 'GENERAL',
      tags: ['false alerts', 'reporting', 'improvement'],
      isPublished: true,
      order: 10,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    }
  ]

  const categories = [
    { value: 'ALL', label: 'All Questions' },
    { value: 'GENERAL', label: 'General' },
    { value: 'SAFETY', label: 'Safety' },
    { value: 'TECHNICAL', label: 'Technical' },
    { value: 'EMERGENCY', label: 'Emergency' },
    { value: 'PRIVACY', label: 'Privacy' }
  ]

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'ALL' || faq.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const toggleExpanded = (faqId: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(faqId)) {
      newExpanded.delete(faqId)
    } else {
      newExpanded.add(faqId)
    }
    setExpandedItems(newExpanded)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'SAFETY': return 'bg-red-100 text-red-800'
      case 'TECHNICAL': return 'bg-blue-100 text-blue-800'
      case 'EMERGENCY': return 'bg-orange-100 text-orange-800'
      case 'PRIVACY': return 'bg-purple-100 text-purple-800'
      case 'GENERAL': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <HelpCircle className="w-8 h-8 text-primary-600" />
              <h1 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our Smart Tourist Safety Platform
            </p>
          </div>
        </div>
      </header>

      {/* Search and Filter */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => (
            <Card key={faq.id} className="border border-gray-200">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleExpanded(faq.id)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(faq.category)}`}>
                          {categories.find(c => c.value === faq.category)?.label}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {expandedItems.has(faq.id) ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                </button>
                
                {expandedItems.has(faq.id) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-4">
                        {faq.tags.map((tag) => (
                          <span key={tag} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button variant="outline">
              Contact Support
            </Button>
          </div>
        )}

        {/* Contact Support */}
        <Card className="mt-8 bg-primary-50 border-primary-200">
          <CardContent className="p-6 text-center">
            <MessageCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-4">
              Our support team is here to help you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="bg-primary-600 hover:bg-primary-700 text-white">
                Contact Support
              </Button>
              <Button variant="outline">
                Live Chat
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
