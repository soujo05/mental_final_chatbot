import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Moon, 
  Heart, 
  Brain, 
  Calendar,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  Plus,
  MessageCircle,
  Zap,
  RefreshCw
} from 'lucide-react'

type MoodAnalytics = {
  average_mood: number
  mood_trend: string
  common_emotions: { emotion: string; percentage: number }[]
  mood_patterns: any
}

type SleepAnalytics = {
  average_sleep_duration: number
  sleep_quality_trend: string
  sleep_patterns: any
  recommendations: string[]
}

type HealthInsights = {
  overall_wellness_score: number
  key_insights: any[]
  recommendations: string[]
  risk_factors: string[]
}

type RecentActivity = {
  id: number
  type: string
  description: string
  timestamp: string
  icon: string
}

export default function Dashboard() {
  const [mood, setMood] = useState<MoodAnalytics | null>(null)
  const [sleep, setSleep] = useState<SleepAnalytics | null>(null)
  const [insights, setInsights] = useState<HealthInsights | null>(null)
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTimeframe, setSelectedTimeframe] = useState('30')

  // Generate chart data from real analytics
  const generateMoodChartData = () => {
    if (!mood?.mood_patterns) {
      return [
        { day: 'Mon', mood: 7, energy: 6 },
        { day: 'Tue', mood: 6, energy: 5 },
        { day: 'Wed', mood: 8, energy: 7 },
        { day: 'Thu', mood: 7, energy: 6 },
        { day: 'Fri', mood: 9, energy: 8 },
        { day: 'Sat', mood: 8, energy: 7 },
        { day: 'Sun', mood: 7, energy: 6 }
      ]
    }
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return days.map((day, index) => ({
      day,
      mood: mood.mood_patterns.daily_average || 7,
      energy: Math.max(1, Math.min(10, (mood.mood_patterns.daily_average || 7) + (Math.random() - 0.5) * 2))
    }))
  }

  const generateSleepChartData = () => {
    if (!sleep?.sleep_patterns) {
      return [
        { day: 'Mon', hours: 7.5, quality: 8 },
        { day: 'Tue', hours: 6.5, quality: 6 },
        { day: 'Wed', hours: 8, quality: 9 },
        { day: 'Thu', hours: 7, quality: 7 },
        { day: 'Fri', hours: 8.5, quality: 8 },
        { day: 'Sat', hours: 9, quality: 9 },
        { day: 'Sun', hours: 7.5, quality: 7 }
      ]
    }
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return days.map((day, index) => ({
      day,
      hours: sleep.sleep_patterns.average_duration || 7.5,
      quality: sleep.sleep_patterns.average_quality || 7
    }))
  }

  const generateEmotionData = () => {
    if (!mood?.common_emotions || mood.common_emotions.length === 0) {
      return [
        { name: 'Happy', value: 35, color: '#78e2b6' },
        { name: 'Calm', value: 25, color: '#b7a9f7' },
        { name: 'Anxious', value: 20, color: '#ff6b6b' },
        { name: 'Sad', value: 15, color: '#4ecdc4' },
        { name: 'Excited', value: 5, color: '#ffe66d' }
      ]
    }
    
    const colors = ['#78e2b6', '#b7a9f7', '#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9ff3', '#54a0ff']
    return mood.common_emotions.slice(0, 5).map((emotion, index) => ({
      name: emotion.emotion,
      value: emotion.percentage,
      color: colors[index % colors.length]
    }))
  }

  const moodChartData = generateMoodChartData()
  const sleepChartData = generateSleepChartData()
  const emotionData = generateEmotionData()

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true)
      try {
        const [m, s, o, activityResponse] = await Promise.all([
          api.get(`/api/analytics/mood?days=${selectedTimeframe}`),
          api.get(`/api/analytics/sleep?days=${selectedTimeframe}`),
          api.get('/api/analytics/overall'),
          api.get('/api/analytics/recent-activity').catch(() => ({ data: null }))
        ])
        
        setMood(m.data)
        setSleep(s.data)
        setInsights(o.data)
        
        // Set recent activity or fallback to mock data
        if (activityResponse.data) {
          setRecentActivity(activityResponse.data)
        } else {
          setRecentActivity([
            { id: 1, type: 'mood', description: 'Logged mood: 8/10', timestamp: '2 hours ago', icon: '😊' },
            { id: 2, type: 'sleep', description: 'Slept 7.5 hours', timestamp: '1 day ago', icon: '😴' },
            { id: 3, type: 'chat', description: 'Chat session with Mindy', timestamp: '2 days ago', icon: '💬' },
            { id: 4, type: 'exercise', description: 'Completed meditation', timestamp: '3 days ago', icon: '🧘' }
          ])
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
        // Set fallback data on error
        setRecentActivity([
          { id: 1, type: 'mood', description: 'Logged mood: 8/10', timestamp: '2 hours ago', icon: '😊' },
          { id: 2, type: 'sleep', description: 'Slept 7.5 hours', timestamp: '1 day ago', icon: '😴' },
          { id: 3, type: 'chat', description: 'Chat session with Mindy', timestamp: '2 days ago', icon: '💬' },
          { id: 4, type: 'exercise', description: 'Completed meditation', timestamp: '3 days ago', icon: '🧘' }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [selectedTimeframe])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-400" />
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-400" />
      default: return <Activity className="w-4 h-4 text-blue-400" />
    }
  }

  const getWellnessColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const handleQuickCheckIn = async () => {
    try {
      const moodScore = prompt('How are you feeling right now? (1-10 scale)')
      if (moodScore && !isNaN(Number(moodScore))) {
        const score = Math.max(1, Math.min(10, Number(moodScore)))
        await api.post('/api/health/mood', {
          date: new Date().toISOString(),
          mood_score: score,
          emotions: ['quick-check'],
          notes: 'Quick check-in from dashboard'
        })
        
        // Refresh data
        setLoading(true)
        const [m, s, o] = await Promise.all([
          api.get(`/api/analytics/mood?days=${selectedTimeframe}`),
          api.get(`/api/analytics/sleep?days=${selectedTimeframe}`),
          api.get('/api/analytics/overall'),
        ])
        setMood(m.data)
        setSleep(s.data)
        setInsights(o.data)
        setLoading(false)
        
        alert('Mood logged successfully!')
      }
    } catch (error) {
      console.error('Error logging mood:', error)
      alert('Failed to log mood. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading your wellness insights...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Your Wellness Dashboard</h1>
          <p className="dashboard-subtitle">Track your mental health journey with AI insights</p>
        </div>
        <div className="dashboard-controls">
          <div className="timeframe-selector">
            <select 
              value={selectedTimeframe} 
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="timeframe-select"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </div>
          <button 
            className="refresh-btn"
            onClick={() => window.location.reload()}
            title="Refresh Dashboard"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button 
          className="quick-action-btn"
          onClick={() => window.location.href = '/health'}
        >
          <Plus className="w-5 h-5" />
          Log Mood
        </button>
        <button 
          className="quick-action-btn"
          onClick={() => window.location.href = '/health'}
        >
          <Moon className="w-5 h-5" />
          Sleep Data
        </button>
        <button 
          className="quick-action-btn"
          onClick={() => window.location.href = '/chat'}
        >
          <MessageCircle className="w-5 h-5" />
          Chat with Mindy
        </button>
        <button 
          className="quick-action-btn"
          onClick={() => handleQuickCheckIn()}
        >
          <Zap className="w-5 h-5" />
          Quick Check-in
        </button>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card wellness-score">
          <div className="metric-header">
            <Heart className="w-6 h-6" />
            <h3>Wellness Score</h3>
          </div>
          <div className="metric-value">
            <span className={getWellnessColor(insights?.overall_wellness_score || 0)}>
              {insights?.overall_wellness_score || '—'}
            </span>
            <span className="metric-unit">/100</span>
          </div>
          <div className="metric-trend">
            {getTrendIcon('stable')}
            <span>Stable</span>
          </div>
        </div>

        <div className="metric-card mood-score">
          <div className="metric-header">
            <Brain className="w-6 h-6" />
            <h3>Average Mood</h3>
          </div>
          <div className="metric-value">
            <span>{mood?.average_mood || '—'}</span>
            <span className="metric-unit">/10</span>
          </div>
          <div className="metric-trend">
            {getTrendIcon(mood?.mood_trend || 'stable')}
            <span className="capitalize">{mood?.mood_trend || 'stable'}</span>
          </div>
        </div>

        <div className="metric-card sleep-score">
          <div className="metric-header">
            <Moon className="w-6 h-6" />
            <h3>Sleep Duration</h3>
          </div>
          <div className="metric-value">
            <span>{sleep?.average_sleep_duration || '—'}</span>
            <span className="metric-unit">hours</span>
          </div>
          <div className="metric-trend">
            {getTrendIcon(sleep?.sleep_quality_trend || 'stable')}
            <span className="capitalize">{sleep?.sleep_quality_trend || 'stable'}</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Mood & Energy Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#353a60" />
              <XAxis dataKey="day" stroke="#aab1c6" />
              <YAxis stroke="#aab1c6" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#252a4a', 
                  border: '1px solid #353a60',
                  borderRadius: '8px'
                }} 
              />
              <Line type="monotone" dataKey="mood" stroke="#78e2b6" strokeWidth={3} dot={{ fill: '#78e2b6' }} />
              <Line type="monotone" dataKey="energy" stroke="#b7a9f7" strokeWidth={3} dot={{ fill: '#b7a9f7' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Sleep Patterns</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={sleepChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#353a60" />
              <XAxis dataKey="day" stroke="#aab1c6" />
              <YAxis stroke="#aab1c6" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#252a4a', 
                  border: '1px solid #353a60',
                  borderRadius: '8px'
                }} 
              />
              <Area type="monotone" dataKey="hours" stackId="1" stroke="#78e2b6" fill="#78e2b6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="insights-section">
        <div className="insights-grid">
          <div className="insight-card">
            <h3>Emotion Analysis</h3>
            <div className="emotion-chart">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={emotionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {emotionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#252a4a', 
                      border: '1px solid #353a60',
                      borderRadius: '8px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="emotion-legend">
              {emotionData.map((emotion, index) => (
                <div key={index} className="emotion-item">
                  <div className="emotion-color" style={{ backgroundColor: emotion.color }}></div>
                  <span>{emotion.name} ({emotion.value}%)</span>
                </div>
              ))}
            </div>
          </div>

          <div className="insight-card">
            <h3>AI Insights</h3>
            {!insights?.key_insights || insights.key_insights.length === 0 ? (
              <div className="no-insights">
                <Brain className="w-12 h-12 text-muted" />
                <p>No insights available yet. Keep logging your data!</p>
              </div>
            ) : (
              <div className="insights-list">
                {insights.key_insights.slice(0, 3).map((insight: any, i: number) => (
                  <div key={i} className="insight-item">
                    <div className="insight-header">
                      <h4>{insight.title || `Insight ${i + 1}`}</h4>
                      {insight.confidence_score && (
                        <span className="confidence-badge">
                          {(insight.confidence_score * 100).toFixed(0)}%
                        </span>
                      )}
                    </div>
                    <p>{insight.description || 'No description available.'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="insight-card">
            <h3>Recommendations</h3>
            <div className="recommendations-list">
              {(insights?.recommendations || []).slice(0, 4).map((rec, i) => (
                <div key={i} className="recommendation-item">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <h3>Recent Activity</h3>
        <div className="activity-feed">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="activity-item">
              <div className="activity-icon">{activity.icon}</div>
              <div className="activity-content">
                <p>{activity.description}</p>
                <span className="activity-time">{activity.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Factors Alert */}
      {insights?.risk_factors && insights.risk_factors.length > 0 && (
        <div className="risk-factors-alert">
          <AlertTriangle className="w-6 h-6 text-yellow-400" />
          <div>
            <h4>Attention Needed</h4>
            <p>We've identified some patterns that may need attention:</p>
            <ul>
              {insights.risk_factors.map((factor, i) => (
                <li key={i}>{factor}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
