'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { MapPin, Calendar, DollarSign, Clock, Plane, Hotel, Utensils, Camera } from 'lucide-react'
import { Trip, Destination, ItineraryItem } from '@/types'
import { toast } from 'react-hot-toast'

interface TripPlannerProps {
  userId: string
  onTripCreated?: (trip: Trip) => void
}

export function TripPlanner({ userId, onTripCreated }: TripPlannerProps) {
  const [isPlanning, setIsPlanning] = useState(false)
  const [tripForm, setTripForm] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: '',
    currency: 'INR',
    destinations: [] as string[]
  })
  const [selectedDestinations, setSelectedDestinations] = useState<Destination[]>([])
  const [generatedItinerary, setGeneratedItinerary] = useState<ItineraryItem[]>([])
  const [destinationQuery, setDestinationQuery] = useState('')

  // Mock popular destinations with detailed information
  const popularDestinations: Destination[] = [
    {
      id: 'dest1',
      name: 'Agra, Uttar Pradesh',
      location: { latitude: 27.1751, longitude: 78.0421, accuracy: 10, timestamp: new Date() },
      type: 'CITY',
      rating: 4.8,
      safetyRating: 8,
      cost: 2500,
      currency: 'INR',
      description: 'Home to the magnificent Taj Mahal and rich Mughal heritage',
      amenities: ['UNESCO Sites', 'Heritage Hotels', 'Shopping', 'Local Cuisine'],
      attractions: [
        'Taj Mahal - Symbol of eternal love',
        'Agra Fort - Mughal architectural masterpiece', 
        'Mehtab Bagh - Best sunset views of Taj',
        'Itmad-ud-Daulah - Baby Taj with intricate inlay work',
        'Fatehpur Sikri - Ghost city with stunning architecture'
      ]
    },
    {
      id: 'dest2',
      name: 'Amritsar, Punjab',
      location: { latitude: 31.6200, longitude: 74.8765, accuracy: 10, timestamp: new Date() },
      type: 'CITY',
      rating: 4.9,
      safetyRating: 9,
      cost: 1800,
      currency: 'INR',
      description: 'Spiritual center of Sikhism with rich cultural heritage',
      amenities: ['Free Langar', 'Heritage Walks', 'Cultural Shows', 'Border Ceremony'],
      attractions: [
        'Golden Temple - Holiest Sikh shrine',
        'Jallianwala Bagh - Historic memorial garden',
        'Wagah Border - India-Pakistan border ceremony',
        'Partition Museum - Stories of 1947 partition',
        'Gobindgarh Fort - Living fort with cultural shows'
      ]
    },
    {
      id: 'dest3',
      name: 'Mumbai, Maharashtra',
      location: { latitude: 18.9220, longitude: 72.8347, accuracy: 10, timestamp: new Date() },
      type: 'CITY',
      rating: 4.4,
      safetyRating: 7,
      cost: 3500,
      currency: 'INR',
      description: 'Financial capital with Bollywood glamour and street food',
      amenities: ['Metro Connectivity', 'Street Food', 'Nightlife', 'Shopping'],
      attractions: [
        'Gateway of India - Iconic waterfront monument',
        'Marine Drive - Queen\'s Necklace promenade',
        'Elephanta Caves - Ancient rock-cut temples',
        'Chhatrapati Shivaji Terminus - Victorian Gothic architecture',
        'Dharavi Slum Tour - Authentic Mumbai experience'
      ]
    },
    {
      id: 'dest4',
      name: 'Delhi, National Capital',
      location: { latitude: 28.6562, longitude: 77.2410, accuracy: 10, timestamp: new Date() },
      type: 'CITY',
      rating: 4.3,
      safetyRating: 7,
      cost: 2800,
      currency: 'INR',
      description: 'Capital city blending ancient history with modern development',
      amenities: ['Metro System', 'Museums', 'Markets', 'Government Tours'],
      attractions: [
        'Red Fort - Mughal emperor\'s main residence',
        'India Gate - War memorial and popular picnic spot',
        'Qutub Minar - Tallest brick minaret in the world',
        'Lotus Temple - Bahá\'í House of Worship',
        'Chandni Chowk - Bustling old market with street food'
      ]
    },
    {
      id: 'dest5',
      name: 'Jaipur, Rajasthan',
      location: { latitude: 26.9124, longitude: 75.7873, accuracy: 10, timestamp: new Date() },
      type: 'CITY',
      rating: 4.6,
      safetyRating: 8,
      cost: 2200,
      currency: 'INR',
      description: 'Pink City famous for palaces, forts and vibrant culture',
      amenities: ['Heritage Hotels', 'Camel Rides', 'Handicrafts', 'Cultural Shows'],
      attractions: [
        'Hawa Mahal - Palace of Winds with 953 windows',
        'Amber Fort - Hilltop fort with elephant rides',
        'City Palace - Royal residence with museums',
        'Jantar Mantar - Ancient astronomical observatory',
        'Nahargarh Fort - Sunset point with city views'
      ]
    },
    {
      id: 'dest6',
      name: 'Goa',
      location: { latitude: 15.2993, longitude: 74.1240, accuracy: 10, timestamp: new Date() },
      type: 'STATE',
      rating: 4.5,
      safetyRating: 8,
      cost: 4000,
      currency: 'INR',
      description: 'Beach paradise with Portuguese heritage and vibrant nightlife',
      amenities: ['Beach Resorts', 'Water Sports', 'Nightlife', 'Seafood'],
      attractions: [
        'Baga Beach - Popular beach with water sports',
        'Old Goa Churches - UNESCO World Heritage sites',
        'Dudhsagar Falls - Spectacular four-tiered waterfall',
        'Spice Plantations - Aromatic spice garden tours',
        'Anjuna Flea Market - Hippie market with unique finds'
      ]
    }
  ]

  const handleDestinationToggle = (destination: Destination) => {
    setSelectedDestinations(prev => {
      const isSelected = prev.some(d => d.id === destination.id)
      if (isSelected) {
        return prev.filter(d => d.id !== destination.id)
      } else {
        return [...prev, destination]
      }
    })
  }

  // Allow typing a place name to add quickly
  const addTypedDestination = () => {
    const name = destinationQuery.trim()
    if (!name) return
    const custom: Destination = {
      id: `custom_${Date.now()}`,
      name,
      location: { latitude: 0, longitude: 0, accuracy: 0, timestamp: new Date() },
      type: 'CITY',
      rating: undefined,
      safetyRating: 7,
      description: 'User entered destination',
      amenities: []
    }
    setSelectedDestinations(prev => [custom, ...prev])
    setDestinationQuery('')
  }

  const generateAIItinerary = async () => {
    if (selectedDestinations.length === 0) {
      toast.error('Please select at least one destination')
      return
    }

    if (!tripForm.startDate || !tripForm.endDate) {
      toast.error('Please select start and end dates')
      return
    }

    setIsPlanning(true)

    try {
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Generate mock itinerary based on selected destinations
      const startDate = new Date(tripForm.startDate)
      const endDate = new Date(tripForm.endDate)
      const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
      
      const itinerary: ItineraryItem[] = []
      let currentDate = new Date(startDate)

      for (let i = 0; i < Math.min(daysDiff, selectedDestinations.length); i++) {
        const destination = selectedDestinations[i]
        const dayNumber = i + 1
        
        // Morning activity - Main attraction
        const mainAttraction = destination.attractions?.[0] || `Explore ${destination.name}`
        itinerary.push({
          id: `item_${i}_1`,
          tripId: 'temp_trip_id',
          destinationId: destination.id,
          startTime: new Date(currentDate.getTime() + 9 * 60 * 60 * 1000), // 9 AM
          endTime: new Date(currentDate.getTime() + 12 * 60 * 60 * 1000), // 12 PM
          activity: mainAttraction.split(' - ')[0],
          cost: Math.floor((destination.cost || 1000) * 0.4),
          currency: destination.currency || 'INR',
          notes: mainAttraction.includes(' - ') ? mainAttraction.split(' - ')[1] : `Must-visit attraction in ${destination.name}`,
          transportMode: i === 0 ? 'TAXI' : 'PUBLIC_TRANSPORT',
          safetyNotes: `Safety rating: ${destination.safetyRating || 5}/10. ${(destination.safetyRating || 5) >= 8 ? 'Very safe area - enjoy freely' : (destination.safetyRating || 5) >= 6 ? 'Generally safe - stay aware of surroundings' : 'Exercise caution - travel in groups'}`
        })

        // Lunch break with local cuisine
        itinerary.push({
          id: `item_${i}_2`,
          tripId: 'temp_trip_id',
          destinationId: destination.id,
          startTime: new Date(currentDate.getTime() + 12 * 60 * 60 * 1000), // 12 PM
          endTime: new Date(currentDate.getTime() + 13 * 60 * 60 * 1000), // 1 PM
          activity: `Local Cuisine Experience`,
          cost: Math.floor((destination.cost || 1000) * 0.2),
          currency: 'INR',
          notes: `Try authentic local dishes and specialties of ${destination.name}`,
          transportMode: 'WALKING',
          safetyNotes: 'Choose restaurants with good hygiene ratings and reviews'
        })

        // Afternoon activity - Second attraction
        if (destination.attractions && destination.attractions.length > 1) {
          const secondAttraction = destination.attractions[1]
          itinerary.push({
            id: `item_${i}_3`,
            tripId: 'temp_trip_id',
            destinationId: destination.id,
            startTime: new Date(currentDate.getTime() + 14 * 60 * 60 * 1000), // 2 PM
            endTime: new Date(currentDate.getTime() + 17 * 60 * 60 * 1000), // 5 PM
            activity: secondAttraction.split(' - ')[0],
            cost: Math.floor((destination.cost || 1000) * 0.3),
            currency: destination.currency || 'INR',
            notes: secondAttraction.includes(' - ') ? secondAttraction.split(' - ')[1] : `Popular attraction in ${destination.name}`,
            transportMode: 'PUBLIC_TRANSPORT',
            safetyNotes: 'Best visited during daylight hours'
          })
        }

        // Evening activity - Cultural/Shopping
        itinerary.push({
          id: `item_${i}_4`,
          tripId: 'temp_trip_id',
          destinationId: destination.id,
          startTime: new Date(currentDate.getTime() + 17 * 60 * 60 * 1000), // 5 PM
          endTime: new Date(currentDate.getTime() + 19 * 60 * 60 * 1000), // 7 PM
          activity: `Shopping & Cultural Experience`,
          cost: Math.floor((destination.cost || 1000) * 0.25),
          currency: 'INR',
          notes: `Explore local markets, handicrafts, and cultural sites in ${destination.name}`,
          transportMode: 'WALKING',
          safetyNotes: 'Keep valuables secure while shopping, bargain respectfully'
        })

        currentDate.setDate(currentDate.getDate() + 1)
      }

      setGeneratedItinerary(itinerary)
      toast.success('AI itinerary generated successfully!')

    } catch (error) {
      console.error('Itinerary generation error:', error)
      toast.error('Failed to generate itinerary. Please try again.')
    } finally {
      setIsPlanning(false)
    }
  }

  const createTrip = async () => {
    if (!tripForm.title || selectedDestinations.length === 0) {
      toast.error('Please fill in trip title and select destinations')
      return
    }

    try {
      const trip: Trip = {
        id: `trip_${Date.now()}`,
        userId,
        title: tripForm.title,
        description: tripForm.description,
        startDate: new Date(tripForm.startDate),
        endDate: new Date(tripForm.endDate),
        destinations: selectedDestinations,
        itinerary: generatedItinerary,
        budget: tripForm.budget ? parseInt(tripForm.budget) : undefined,
        currency: tripForm.currency,
        status: 'PLANNING',
        safetyScore: Math.round(selectedDestinations.reduce((acc, dest) => acc + (dest.safetyRating || 5), 0) / selectedDestinations.length),
        createdAt: new Date(),
        updatedAt: new Date()
      }

      // In a real app, save to Firebase
      console.log('Trip created:', trip)
      onTripCreated?.(trip)
      toast.success('Trip created successfully!')

      // Reset form
      setTripForm({
        title: '',
        description: '',
        startDate: '',
        endDate: '',
        budget: '',
        currency: 'INR',
        destinations: []
      })
      setSelectedDestinations([])
      setGeneratedItinerary([])

    } catch (error) {
      console.error('Trip creation error:', error)
      toast.error('Failed to create trip. Please try again.')
    }
  }

  const getActivityIcon = (activity: string) => {
    if (activity.includes('Visit') || activity.includes('Explore')) return <Camera className="w-4 h-4" />
    if (activity.includes('Lunch') || activity.includes('Dinner')) return <Utensils className="w-4 h-4" />
    if (activity.includes('Hotel') || activity.includes('Stay')) return <Hotel className="w-4 h-4" />
    if (activity.includes('Travel') || activity.includes('Transport')) return <Plane className="w-4 h-4" />
    return <MapPin className="w-4 h-4" />
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <div className="space-y-8">
      {/* Step Progress */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-medium">1</div>
          <span className="ml-2 text-sm font-medium text-gray-900">Trip Details</span>
        </div>
        <div className="h-px w-12 bg-gray-300"></div>
        <div className="flex items-center">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            selectedDestinations.length > 0 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>2</div>
          <span className={`ml-2 text-sm font-medium ${selectedDestinations.length > 0 ? 'text-gray-900' : 'text-gray-500'}`}>
            Destinations
          </span>
        </div>
        <div className="h-px w-12 bg-gray-300"></div>
        <div className="flex items-center">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            generatedItinerary.length > 0 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>3</div>
          <span className={`ml-2 text-sm font-medium ${generatedItinerary.length > 0 ? 'text-gray-900' : 'text-gray-500'}`}>
            Itinerary
          </span>
        </div>
      </div>

      {/* Trip Planning Form */}
      <Card className="overflow-hidden border-0 shadow-lg bg-white/70 backdrop-blur-sm">
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Trip Details</h3>
              <p className="text-blue-100 text-sm">Tell us about your dream destination</p>
            </div>
          </div>
        </div>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Trip Title *
              </label>
              <input
                type="text"
                value={tripForm.title}
                onChange={(e) => setTripForm(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-gray-50/50"
                placeholder="e.g., Golden Triangle Adventure"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Budget
              </label>
              <div className="flex space-x-2">
                <select
                  value={tripForm.currency}
                  onChange={(e) => setTripForm(prev => ({ ...prev, currency: e.target.value }))}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50/50"
                >
                  <option value="INR">₹ INR</option>
                  <option value="USD">$ USD</option>
                  <option value="EUR">€ EUR</option>
                </select>
                <input
                  type="number"
                  value={tripForm.budget}
                  onChange={(e) => setTripForm(prev => ({ ...prev, budget: e.target.value }))}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50/50"
                  placeholder="50,000"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              value={tripForm.description}
              onChange={(e) => setTripForm(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50/50"
              rows={3}
              placeholder="Tell us about your travel style, interests, and preferences..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Start Date *
              </label>
              <input
                type="date"
                value={tripForm.startDate}
                onChange={(e) => setTripForm(prev => ({ ...prev, startDate: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50/50"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                End Date *
              </label>
              <input
                type="date"
                value={tripForm.endDate}
                onChange={(e) => setTripForm(prev => ({ ...prev, endDate: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50/50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Destination Selection */}
      <Card className="overflow-hidden border-0 shadow-lg bg-white/70 backdrop-blur-sm">
        <div className="bg-gradient-to-r from-teal-600 to-blue-600 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Choose Destinations</h3>
              <p className="text-teal-100 text-sm">Select from curated safe destinations</p>
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          {/* Selected destinations summary */}
          {selectedDestinations.length > 0 && (
            <div className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-primary-900">Selected Destinations</h4>
                <span className="text-sm text-primary-600">{selectedDestinations.length} selected</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedDestinations.map((dest) => (
                  <span
                    key={dest.id}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                  >
                    {dest.name}
                    <button
                      onClick={() => handleDestinationToggle(dest)}
                      className="ml-1 text-primary-600 hover:text-primary-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Custom destination input */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Add Custom Destination
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={destinationQuery}
                onChange={(e) => setDestinationQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') addTypedDestination() }}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50/50"
                placeholder="Type a city or place name..."
              />
              <Button onClick={addTypedDestination} variant="outline" className="px-6">
                Add
              </Button>
            </div>
          </div>

          {/* Popular destinations */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Popular Destinations</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularDestinations.map((destination) => (
                <div
                  key={destination.id}
                  className={`group relative p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                    selectedDestinations.some(d => d.id === destination.id)
                      ? 'border-primary-500 bg-primary-50 shadow-md'
                      : 'border-gray-200 hover:border-primary-300 hover:shadow-sm'
                  }`}
                  onClick={() => handleDestinationToggle(destination)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                        {destination.name}
                      </h5>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{destination.description}</p>
                      
                      {/* Top Attractions */}
                      {destination.attractions && destination.attractions.length > 0 && (
                        <div className="mt-2">
                          <p className="text-xs font-medium text-gray-700 mb-1">Must Visit:</p>
                          <div className="space-y-1">
                            {destination.attractions.slice(0, 3).map((attraction, index) => (
                              <div key={index} className="flex items-start space-x-1">
                                <div className="h-1 w-1 bg-primary-400 rounded-full mt-1.5 flex-shrink-0"></div>
                                <span className="text-xs text-gray-600 line-clamp-1">{attraction}</span>
                              </div>
                            ))}
                            {destination.attractions.length > 3 && (
                              <span className="text-xs text-primary-600 font-medium">
                                +{destination.attractions.length - 3} more places
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-4 mt-3">
                        <div className="flex items-center space-x-1">
                          <div className={`h-2 w-2 rounded-full ${
                            (destination.safetyRating || 5) >= 8 ? 'bg-green-400' :
                            (destination.safetyRating || 5) >= 6 ? 'bg-yellow-400' :
                            'bg-red-400'
                          }`}></div>
                          <span className="text-xs text-gray-600">
                            Safety: {destination.safetyRating || 5}/10
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-600">
                            ₹{destination.cost}/day avg
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      <div className={`h-5 w-5 rounded border-2 flex items-center justify-center transition-colors ${
                        selectedDestinations.some(d => d.id === destination.id)
                          ? 'bg-primary-600 border-primary-600'
                          : 'border-gray-300 group-hover:border-primary-400'
                      }`}>
                        {selectedDestinations.some(d => d.id === destination.id) && (
                          <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generate Itinerary Button */}
      {selectedDestinations.length > 0 && (
        <div className="text-center">
          <Button
            onClick={generateAIItinerary}
            loading={isPlanning}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            size="lg"
          >
            {isPlanning ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Generating AI Itinerary...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Generate AI Itinerary</span>
              </div>
            )}
          </Button>
          <p className="text-sm text-gray-500 mt-2">
            Our AI will create a personalized itinerary based on your preferences
          </p>
        </div>
      )}

      {/* Generated Itinerary */}
      {generatedItinerary.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Itinerary</CardTitle>
            <CardDescription>
              AI-optimized schedule with safety recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {generatedItinerary.map((item, index) => (
                <div key={item.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    {getActivityIcon(item.activity)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{item.activity}</h4>
                        <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-gray-500" />
                            <span className="text-xs text-gray-500">
                              {formatTime(item.startTime)} - {formatTime(item.endTime)}
                            </span>
                          </div>
                          {(item.cost || 0) > 0 && (
                            <div className="flex items-center space-x-1">
                              <DollarSign className="w-3 h-3 text-gray-500" />
                              <span className="text-xs text-gray-500">
                                ₹{item.cost}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {item.safetyNotes && (
                      <div className="mt-2 p-2 bg-warning-50 border border-warning-200 rounded text-xs text-warning-700">
                        <strong>Safety Note:</strong> {item.safetyNotes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex space-x-4">
              <Button
                onClick={createTrip}
                className="flex-1 bg-success-600 hover:bg-success-700 text-white"
              >
                Create Trip
              </Button>
              <Button
                onClick={() => setGeneratedItinerary([])}
                variant="outline"
                className="flex-1"
              >
                Regenerate
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
