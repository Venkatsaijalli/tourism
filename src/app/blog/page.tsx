'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { BookOpen, Search, Filter, Clock, User, Eye, Heart } from 'lucide-react'
import { BlogPost } from '@/types'

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  // Mock blog posts
  const blogPosts: BlogPost[] = [
    {
      id: 'post1',
      title: '10 Essential Safety Tips for Solo Travelers in India',
      slug: 'safety-tips-solo-travelers-india',
      content: 'Traveling solo in India can be an incredible experience, but safety should always be your top priority...',
      excerpt: 'Discover essential safety tips and best practices for solo travelers exploring India safely and confidently.',
      author: 'Safety Team',
      tags: ['Safety', 'Solo Travel', 'India', 'Travel Tips'],
      category: 'SAFETY',
      featuredImage: '/images/safety-tips.jpg',
      isPublished: true,
      publishedAt: new Date('2024-11-15'),
      createdAt: new Date('2024-11-15'),
      updatedAt: new Date('2024-11-15'),
      views: 1250,
      likes: 89
    },
    {
      id: 'post2',
      title: 'Best Time to Visit Popular Indian Destinations',
      slug: 'best-time-visit-indian-destinations',
      content: 'Planning your trip to India? Timing is everything when it comes to weather, crowds, and costs...',
      excerpt: 'A comprehensive guide to the best times to visit popular destinations across India.',
      author: 'Travel Experts',
      tags: ['Destinations', 'Planning', 'Weather', 'Seasons'],
      category: 'TRAVEL_TIPS',
      featuredImage: '/images/destinations.jpg',
      isPublished: true,
      publishedAt: new Date('2024-11-10'),
      createdAt: new Date('2024-11-10'),
      updatedAt: new Date('2024-11-10'),
      views: 980,
      likes: 67
    },
    {
      id: 'post3',
      title: 'Digital Tourist ID: Your Passport to Safe Travel',
      slug: 'digital-tourist-id-safe-travel',
      content: 'Learn how our blockchain-secured Digital Tourist ID enhances your travel safety and convenience...',
      excerpt: 'Understanding the benefits and features of our secure Digital Tourist ID system.',
      author: 'Tech Team',
      tags: ['Digital ID', 'Technology', 'Security', 'Blockchain'],
      category: 'TECHNOLOGY',
      featuredImage: '/images/digital-id.jpg',
      isPublished: true,
      publishedAt: new Date('2024-11-05'),
      createdAt: new Date('2024-11-05'),
      updatedAt: new Date('2024-11-05'),
      views: 756,
      likes: 45
    },
    {
      id: 'post4',
      title: 'Emergency Preparedness: What Every Tourist Should Know',
      slug: 'emergency-preparedness-tourist-guide',
      content: 'Being prepared for emergencies while traveling can save your life. Here\'s what you need to know...',
      excerpt: 'Essential emergency preparedness tips and resources for tourists.',
      author: 'Emergency Response Team',
      tags: ['Emergency', 'Preparedness', 'Safety', 'Guide'],
      category: 'SAFETY',
      featuredImage: '/images/emergency.jpg',
      isPublished: true,
      publishedAt: new Date('2024-10-28'),
      createdAt: new Date('2024-10-28'),
      updatedAt: new Date('2024-10-28'),
      views: 1120,
      likes: 78
    },
    {
      id: 'post5',
      title: 'Hidden Gems: Off-the-Beaten-Path Destinations in India',
      slug: 'hidden-gems-india-off-beaten-path',
      content: 'Explore the lesser-known but equally beautiful destinations that offer authentic Indian experiences...',
      excerpt: 'Discover hidden gems and off-the-beaten-path destinations for authentic travel experiences.',
      author: 'Local Guides',
      tags: ['Hidden Gems', 'Destinations', 'Authentic', 'Local'],
      category: 'DESTINATIONS',
      featuredImage: '/images/hidden-gems.jpg',
      isPublished: true,
      publishedAt: new Date('2024-10-20'),
      createdAt: new Date('2024-10-20'),
      updatedAt: new Date('2024-10-20'),
      views: 890,
      likes: 92
    },
    {
      id: 'post6',
      title: 'Cost-Effective Travel: Budget Tips for Indian Tourism',
      slug: 'cost-effective-travel-budget-tips',
      content: 'Traveling in India doesn\'t have to break the bank. Here are our top budget-friendly tips...',
      excerpt: 'Smart budgeting tips and cost-saving strategies for traveling in India.',
      author: 'Budget Travel Experts',
      tags: ['Budget', 'Cost-Effective', 'Money-Saving', 'Tips'],
      category: 'TRAVEL_TIPS',
      featuredImage: '/images/budget-travel.jpg',
      isPublished: true,
      publishedAt: new Date('2024-10-15'),
      createdAt: new Date('2024-10-15'),
      updatedAt: new Date('2024-10-15'),
      views: 1340,
      likes: 156
    }
  ]

  const categories = [
    { value: 'ALL', label: 'All Posts' },
    { value: 'SAFETY', label: 'Safety' },
    { value: 'TRAVEL_TIPS', label: 'Travel Tips' },
    { value: 'DESTINATIONS', label: 'Destinations' },
    { value: 'TECHNOLOGY', label: 'Technology' },
    { value: 'NEWS', label: 'News' }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'ALL' || post.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'SAFETY': return 'bg-red-100 text-red-800'
      case 'TRAVEL_TIPS': return 'bg-blue-100 text-blue-800'
      case 'DESTINATIONS': return 'bg-green-100 text-green-800'
      case 'TECHNOLOGY': return 'bg-purple-100 text-purple-800'
      case 'NEWS': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <BookOpen className="w-8 h-8 text-primary-600" />
              <h1 className="text-3xl font-bold text-gray-900">Travel Blog & Guides</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert tips, safety guides, and travel insights to make your journey safe and memorable
            </p>
          </div>
        </div>
      </header>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles, tips, and guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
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

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <Card className="mb-8 bg-gradient-to-r from-primary-50 to-secondary-50 border-primary-200">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(filteredPosts[0].category)}`}>
                      {categories.find(c => c.value === filteredPosts[0].category)?.label}
                    </span>
                    <span className="text-xs text-gray-500">Featured</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-gray-600 mb-4">
                    {filteredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{filteredPosts[0].author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatDate(filteredPosts[0].publishedAt!)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{filteredPosts[0].views} views</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.slice(1).map((post) => (
            <Card key={post.id} className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                    {categories.find(c => c.value === post.category)?.label}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                      {tag}
                    </span>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                      +{post.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatDate(post.publishedAt!)}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>{post.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-3 h-3" />
                      <span>{post.likes}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-500">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
          </div>
        )}

        {/* Load More Button */}
        {filteredPosts.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" className="px-8">
              Load More Articles
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
