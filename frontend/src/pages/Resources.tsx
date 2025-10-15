import { useState } from 'react'
import { 
  BookOpen, 
  Play, 
  Phone, 
  HelpCircle, 
  ExternalLink,
  Search,
  Filter,
  Heart,
  Brain,
  Shield,
  Users
} from 'lucide-react'

type Resource = {
  id: number
  title: string
  description: string
  type: 'article' | 'video' | 'helpline' | 'faq'
  category: string
  url?: string
  phone?: string
  duration?: string
  author?: string
  date?: string
  tags?: string[]
}

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedType, setSelectedType] = useState('all')

  const resources: Resource[] = [
    // Articles
    {
      id: 1,
      title: "Understanding Anxiety: A Complete Guide",
      description: "Learn about anxiety disorders, symptoms, and evidence-based coping strategies.",
      type: 'article',
      category: 'anxiety',
      url: 'https://example.com/anxiety-guide',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      tags: ['anxiety', 'mental-health', 'coping-strategies']
    },
    {
      id: 2,
      title: "Building Resilience in Difficult Times",
      description: "Practical tips for developing emotional resilience and mental strength.",
      type: 'article',
      category: 'resilience',
      url: 'https://example.com/resilience-guide',
      author: 'Dr. Michael Chen',
      date: '2024-01-10',
      tags: ['resilience', 'stress-management', 'wellness']
    },
    {
      id: 3,
      title: "The Science of Sleep and Mental Health",
      description: "How sleep affects your mental wellbeing and tips for better rest.",
      type: 'article',
      category: 'sleep',
      url: 'https://example.com/sleep-mental-health',
      author: 'Dr. Emily Rodriguez',
      date: '2024-01-08',
      tags: ['sleep', 'mental-health', 'wellness']
    },
    {
      id: 4,
      title: "Mindfulness and Meditation: Getting Started",
      description: "A beginner's guide to mindfulness practices and their mental health benefits.",
      type: 'article',
      category: 'mindfulness',
      url: 'https://example.com/mindfulness-guide',
      author: 'Dr. Lisa Wang',
      date: '2024-01-05',
      tags: ['mindfulness', 'meditation', 'stress-relief']
    },

    // Videos
    {
      id: 5,
      title: "Breathing Techniques for Stress Relief",
      description: "Learn simple breathing exercises to manage stress and anxiety in real-time.",
      type: 'video',
      category: 'stress',
      url: 'https://example.com/breathing-techniques',
      duration: '8:30',
      author: 'Mindfulness Coach Alex',
      date: '2024-01-12',
      tags: ['breathing', 'stress-relief', 'anxiety']
    },
    {
      id: 6,
      title: "Building Healthy Relationships",
      description: "Tips for maintaining healthy relationships and setting boundaries.",
      type: 'video',
      category: 'relationships',
      url: 'https://example.com/healthy-relationships',
      duration: '12:45',
      author: 'Therapist Maria',
      date: '2024-01-09',
      tags: ['relationships', 'boundaries', 'communication']
    },
    {
      id: 7,
      title: "Understanding Depression: Signs and Support",
      description: "Recognizing depression symptoms and finding appropriate support.",
      type: 'video',
      category: 'depression',
      url: 'https://example.com/depression-support',
      duration: '15:20',
      author: 'Dr. James Wilson',
      date: '2024-01-07',
      tags: ['depression', 'mental-health', 'support']
    },

    // Helplines
    {
      id: 8,
      title: "National Suicide Prevention Lifeline",
      description: "24/7 crisis support for anyone in emotional distress or suicidal crisis.",
      type: 'helpline',
      category: 'crisis',
      phone: '988',
      tags: ['crisis', 'suicide-prevention', '24-7']
    },
    {
      id: 9,
      title: "Crisis Text Line",
      description: "Free, 24/7 crisis support via text message for anyone in crisis.",
      type: 'helpline',
      category: 'crisis',
      phone: 'Text HOME to 741741',
      tags: ['crisis', 'text-support', '24-7']
    },
    {
      id: 10,
      title: "National Alliance on Mental Illness (NAMI)",
      description: "Support, education, and advocacy for people with mental illness and their families.",
      type: 'helpline',
      category: 'support',
      phone: '1-800-950-NAMI (6264)',
      tags: ['support', 'education', 'advocacy']
    },
    {
      id: 11,
      title: "SAMHSA National Helpline",
      description: "Free, confidential treatment referral and information service for mental health.",
      type: 'helpline',
      category: 'treatment',
      phone: '1-800-662-HELP (4357)',
      tags: ['treatment', 'referral', 'confidential']
    },

    // FAQs
    {
      id: 12,
      title: "How do I know if I need professional help?",
      description: "Signs that indicate you might benefit from professional mental health support.",
      type: 'faq',
      category: 'general',
      tags: ['professional-help', 'signs', 'support']
    },
    {
      id: 13,
      title: "What's the difference between therapy and counseling?",
      description: "Understanding the different types of mental health professionals and services.",
      type: 'faq',
      category: 'therapy',
      tags: ['therapy', 'counseling', 'professionals']
    },
    {
      id: 14,
      title: "How can I support a friend with mental health issues?",
      description: "Practical ways to help and support friends or family members struggling with mental health.",
      type: 'faq',
      category: 'support',
      tags: ['supporting-others', 'friends', 'family']
    },
    {
      id: 15,
      title: "Are mental health apps effective?",
      description: "Research on the effectiveness of mental health apps and digital tools.",
      type: 'faq',
      category: 'technology',
      tags: ['apps', 'digital-health', 'effectiveness']
    }
  ]

  const categories = [
    { id: 'all', name: 'All Categories', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'anxiety', name: 'Anxiety', icon: <Brain className="w-4 h-4" /> },
    { id: 'depression', name: 'Depression', icon: <Heart className="w-4 h-4" /> },
    { id: 'stress', name: 'Stress', icon: <Shield className="w-4 h-4" /> },
    { id: 'relationships', name: 'Relationships', icon: <Users className="w-4 h-4" /> },
    { id: 'mindfulness', name: 'Mindfulness', icon: <Brain className="w-4 h-4" /> },
    { id: 'sleep', name: 'Sleep', icon: <Heart className="w-4 h-4" /> },
    { id: 'crisis', name: 'Crisis Support', icon: <Phone className="w-4 h-4" /> }
  ]

  const types = [
    { id: 'all', name: 'All Types', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'article', name: 'Articles', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'video', name: 'Videos', icon: <Play className="w-4 h-4" /> },
    { id: 'helpline', name: 'Helplines', icon: <Phone className="w-4 h-4" /> },
    { id: 'faq', name: 'FAQs', icon: <HelpCircle className="w-4 h-4" /> }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    const matchesType = selectedType === 'all' || resource.type === selectedType
    
    return matchesSearch && matchesCategory && matchesType
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return <BookOpen className="w-5 h-5" />
      case 'video': return <Play className="w-5 h-5" />
      case 'helpline': return <Phone className="w-5 h-5" />
      case 'faq': return <HelpCircle className="w-5 h-5" />
      default: return <BookOpen className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'text-blue-400'
      case 'video': return 'text-red-400'
      case 'helpline': return 'text-green-400'
      case 'faq': return 'text-yellow-400'
      default: return 'text-muted'
    }
  }

  return (
    <div className="container">
      <div className="resources-header">
        <h1>Mental Wellness Resources</h1>
        <p>Access articles, videos, helplines, and FAQs to support your mental health journey</p>
      </div>

      {/* Search and Filters */}
      <div className="resources-controls">
        <div className="search-container">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filters">
          <div className="filter-group">
            <Filter className="w-4 h-4" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="filter-select"
            >
              {types.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="resources-grid">
        {filteredResources.map(resource => (
          <div key={resource.id} className="resource-card">
            <div className="resource-header">
              <div className="resource-type">
                <span className={`type-icon ${getTypeColor(resource.type)}`}>
                  {getTypeIcon(resource.type)}
                </span>
                <span className="type-label">{resource.type.toUpperCase()}</span>
              </div>
              {resource.duration && (
                <span className="duration">{resource.duration}</span>
              )}
            </div>
            
            <h3 className="resource-title">{resource.title}</h3>
            <p className="resource-description">{resource.description}</p>
            
            {resource.author && (
              <div className="resource-meta">
                <span className="author">By {resource.author}</span>
                {resource.date && (
                  <span className="date">{new Date(resource.date).toLocaleDateString()}</span>
                )}
              </div>
            )}
            
            {resource.tags && (
              <div className="resource-tags">
                {resource.tags.map(tag => (
                  <span key={tag} className="tag">#{tag}</span>
                ))}
              </div>
            )}
            
            <div className="resource-actions">
              {resource.url && (
                <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                  <ExternalLink className="w-4 h-4" />
                  {resource.type === 'video' ? 'Watch' : 'Read More'}
                </a>
              )}
              {resource.phone && (
                <a href={`tel:${resource.phone.replace(/\D/g, '')}`} className="resource-link phone">
                  <Phone className="w-4 h-4" />
                  Call {resource.phone}
                </a>
              )}
              {resource.type === 'faq' && (
                <button className="resource-link faq">
                  <HelpCircle className="w-4 h-4" />
                  View Answer
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="no-resources">
          <BookOpen className="w-12 h-12 text-muted" />
          <h3>No resources found</h3>
          <p>Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  )
}
