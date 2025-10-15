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
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  Moon, 
  Heart, 
  Activity, 
  TrendingUp, 
  TrendingDown,
  Plus,
  Calendar,
  Clock,
  Target,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Star,
  Award,
  Target as TargetIcon
} from 'lucide-react'

type SleepData = {
  id?: number
  date: string
  bedtime?: string
  wake_time?: string
  sleep_duration_hours?: number
  sleep_quality_score?: number
  deep_sleep_hours?: number
  rem_sleep_hours?: number
  light_sleep_hours?: number
  sleep_notes?: string
}

type MoodEntry = {
  id?: number
  date: string
  mood_score: number
  emotions?: string[]
  energy_level?: number
  stress_level?: number
  anxiety_level?: number
  depression_level?: number
  notes?: string
  triggers?: string[]
  activities?: string[]
}

type HealthMetric = {
  id?: number
  date: string
  metric_type: string
  value: number
  unit?: string
  notes?: string
}

export default function Health(){
  // Sleep form/state
  const [sleepForm,setSleepForm]=useState<SleepData>({date: new Date().toISOString().slice(0,16), sleep_quality_score:7})
  const [sleepList,setSleepList]=useState<SleepData[]>([])

  // Mood form/state
  const [moodForm,setMoodForm]=useState<MoodEntry>({date: new Date().toISOString().slice(0,16), mood_score:6})
  const [moodList,setMoodList]=useState<MoodEntry[]>([])

  // Health metric form/state
  const [metricForm,setMetricForm]=useState<HealthMetric>({date: new Date().toISOString().slice(0,16), metric_type:'steps', value: 1000})
  const [metricList,setMetricList]=useState<HealthMetric[]>([])

  // Quick mood entry
  const [quickMood,setQuickMood]=useState(6)
  
  // Active tab state
  const [activeTab, setActiveTab] = useState('overview')

  async function load(){
    const [sleep,mood,metrics] = await Promise.all([
      api.get('/api/health/sleep?limit=30'),
      api.get('/api/health/mood?limit=30'),
      api.get('/api/health/metrics?limit=30'),
    ])
    setSleepList(sleep.data)
    setMoodList(mood.data)
    setMetricList(metrics.data)
  }

  useEffect(()=>{ load() },[])

  function iso(dt: string){
    // If input is "YYYY-MM-DDTHH:mm" return ISO; else pass-through
    if(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(dt)) return new Date(dt).toISOString()
    return dt
  }

  async function submitSleep(e:React.FormEvent){
    e.preventDefault()
    const payload = { ...sleepForm, date: iso(sleepForm.date), bedtime: sleepForm.bedtime? iso(sleepForm.bedtime): undefined, wake_time: sleepForm.wake_time? iso(sleepForm.wake_time): undefined }
    const {data}=await api.post('/api/health/sleep', payload)
    setSleepList([data, ...sleepList])
  }

  async function submitMood(e:React.FormEvent){
    e.preventDefault()
    const payload = { ...moodForm, date: iso(moodForm.date) }
    const {data}=await api.post('/api/health/mood', payload)
    setMoodList([data, ...moodList])
  }

  async function submitMetric(e:React.FormEvent){
    e.preventDefault()
    const payload = { ...metricForm, date: iso(metricForm.date) }
    const {data}=await api.post('/api/health/metrics', payload)
    setMetricList([data, ...metricList])
  }

  async function quickMoodSubmit(){
    const payload = { date: new Date().toISOString(), mood_score: quickMood }
    const {data}=await api.post('/api/health/mood', payload)
    setMoodList([data, ...moodList])
  }
  
  // Helper function to format dates for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  
  // Get last 7 days of data for charts
  const last7DaysSleep = [...sleepList]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-7);
    
  const last7DaysMood = [...moodList]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-7);
    
  const stepsData = [...metricList]
    .filter(m => m.metric_type === 'steps')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-7);

  // Format data for Recharts
  const sleepChartData = last7DaysSleep.map(sleep => ({
    day: formatDate(sleep.date),
    hours: sleep.sleep_duration_hours || 0,
    quality: sleep.sleep_quality_score || 0
  }));

  const moodChartData = last7DaysMood.map(mood => ({
    day: formatDate(mood.date),
    mood: mood.mood_score,
    energy: mood.energy_level || 5,
    stress: mood.stress_level || 5
  }));

  const activityChartData = stepsData.map(metric => ({
    day: formatDate(metric.date),
    steps: metric.value,
    target: 10000
  }));

  // Calculate averages for overview cards
  const avgSleep = last7DaysSleep.length > 0 
    ? (last7DaysSleep.reduce((sum, item) => sum + (item.sleep_duration_hours || 0), 0) / last7DaysSleep.length).toFixed(1)
    : 0;

  const avgMood = last7DaysMood.length > 0 
    ? (last7DaysMood.reduce((sum, item) => sum + item.mood_score, 0) / last7DaysMood.length).toFixed(1)
    : 0;

  const avgSteps = stepsData.length > 0 
    ? Math.round(stepsData.reduce((sum, item) => sum + item.value, 0) / stepsData.length)
    : 0;

  return (
    <div className="container">
      {/* Header */}
      <div className="health-header">
        <div>
          <h1 className="health-title">Health & Wellness</h1>
          <p className="health-subtitle">Track your mental and physical health journey</p>
        </div>
        <button 
          className="refresh-btn"
          onClick={load}
          title="Refresh Data"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="health-tabs">
        {[
          { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'sleep', label: 'Sleep', icon: <Moon className="w-4 h-4" /> },
          { id: 'mood', label: 'Mood', icon: <Heart className="w-4 h-4" /> },
          { id: 'metrics', label: 'Activity', icon: <Activity className="w-4 h-4" /> }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`health-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* Quick Mood Entry - Always visible */}
      <div className="quick-mood-card">
        <div className="quick-mood-header">
          <div className="quick-mood-icon">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h3>Quick Mood Check-in</h3>
            <p>How are you feeling right now?</p>
          </div>
        </div>
        <div className="quick-mood-controls">
          <div className="mood-slider-container">
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={quickMood} 
              onChange={e=>setQuickMood(Number(e.target.value))} 
              className="mood-slider"
            />
            <div className="mood-labels">
              <span>😔</span>
              <span>😐</span>
              <span>😊</span>
            </div>
          </div>
          <div className="mood-display">
            <span className="mood-score">{quickMood}</span>
            <span className="mood-description">
              {quickMood<=3?'Low' : quickMood<=6?'Okay' : 'Good'}
            </span>
          </div>
          <button className="mood-save-btn" onClick={quickMoodSubmit}>
            <Zap className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>
      
      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="health-cards">
          {/* Sleep Overview Chart */}
          <div className="health-card">
            <div className="health-card-header">
              <div className="health-card-icon sleep">
                <Moon className="w-5 h-5" />
              </div>
              <h3 className="health-card-title">Sleep Duration</h3>
            </div>
            <div style={{ height: '300px', marginTop: '20px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sleepChartData}>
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
                  <Bar dataKey="hours" fill="#78e2b6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            {/* Sleep insights */}
            <div className="health-insight">
              <h4>Sleep Insights</h4>
              <p>
                {last7DaysSleep.length === 0 ? (
                  "No sleep data available. Start tracking your sleep to see insights."
                ) : (
                  <>
                    Average sleep: <strong>{avgSleep}h</strong>. 
                    {last7DaysSleep.length >= 3 ? (
                      (() => {
                        const recentSleep = last7DaysSleep.slice(0, 3);
                        const avgDuration = recentSleep.reduce((sum, item) => sum + (item.sleep_duration_hours || 0), 0) / Math.max(1, recentSleep.filter(s => s.sleep_duration_hours !== undefined).length);
                        const avgQuality = recentSleep.reduce((sum, item) => sum + (item.sleep_quality_score || 5), 0) / recentSleep.length;
                        
                        if (avgDuration < 6) return "You're not getting enough sleep. Adults need 7-9 hours for optimal health.";
                        if (avgDuration > 9) return "You're getting more sleep than average. If you feel rested, that's great!";
                        if (avgQuality < 5) return "Your sleep quality is low. Consider improving your sleep environment.";
                        if (avgQuality >= 7 && avgDuration >= 7) return "Great job! You're getting good quality sleep of sufficient duration.";
                        
                        if (last7DaysSleep.every(s => (s.sleep_quality_score || 0) > 6)) {
                          return "Your sleep quality has been consistently good.";
                        } else if (last7DaysSleep.every(s => (s.sleep_quality_score || 0) < 4)) {
                          return "Your sleep quality has been consistently poor. Consider adjusting your sleep habits.";
                        } else {
                          return "Your sleep patterns show some variability. Try to maintain a consistent sleep schedule.";
                        }
                      })()
                    ) : "Add more sleep entries to see detailed insights."}
                  </>
                )}
              </p>
            </div>
          </div>
          
          {/* Mood Overview Chart */}
          <div className="health-card">
            <div className="health-card-header">
              <div className="health-card-icon mood">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="health-card-title">Mood Trends</h3>
            </div>
            <div style={{ height: '300px', marginTop: '20px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={moodChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#353a60" />
                  <XAxis dataKey="day" stroke="#aab1c6" />
                  <YAxis stroke="#aab1c6" domain={[1, 10]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#252a4a', 
                      border: '1px solid #353a60',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="mood" 
                    stroke="#fbbf24" 
                    strokeWidth={3}
                    dot={{ fill: '#fbbf24', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#fbbf24', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            {/* Mood insights */}
            <div className="health-insight">
              <h4>Mood Insights</h4>
              <p>
                {last7DaysMood.length === 0 ? (
                  "No mood data available. Start tracking your mood to see insights."
                ) : (
                  <>
                    Average mood: <strong>{avgMood}/10</strong>. 
                    {last7DaysMood.length >= 3 ? (
                      (() => {
                        const trend = last7DaysMood.slice(-3).map(m => m.mood_score);
                        const isImproving = trend[0] < trend[1] && trend[1] < trend[2];
                        const isWorsening = trend[0] > trend[1] && trend[1] > trend[2];
                        const isStable = Math.max(...trend) - Math.min(...trend) <= 1;
                        
                        if (isImproving) return "Your mood has been improving recently. Keep up the good work!";
                        if (isWorsening) return "Your mood has been declining recently. Consider activities that boost your wellbeing.";
                        if (isStable) return "Your mood has been stable recently.";
                        return "Your mood shows some variability. Track what affects your emotions.";
                      })()
                    ) : "Add more mood entries to see detailed insights."}
                  </>
                )}
              </p>
            </div>
          </div>
          
          {/* Health Metrics Chart */}
          <div className="health-card">
            <div className="health-card-header">
              <div className="health-card-icon activity">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="health-card-title">Activity Tracking</h3>
            </div>
            <div style={{ height: '300px', marginTop: '20px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityChartData}>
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
                  <Bar dataKey="steps" fill="#4ecdc4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            {/* Steps insights */}
            <div className="health-insight">
              <h4>Activity Insights</h4>
              <p>
                {stepsData.length === 0 ? (
                  "No activity data available. Start tracking your steps to see insights."
                ) : (
                  <>
                    Average daily steps: <strong>{avgSteps.toLocaleString()}</strong>. 
                    {(() => {
                      if (avgSteps < 3000) return "You're below the recommended daily activity level. Try to increase your steps gradually.";
                      if (avgSteps < 7000) return "You're moderately active. Aim for 10,000 steps for optimal health benefits.";
                      if (avgSteps >= 10000) return "Excellent! You're meeting or exceeding the recommended 10,000 steps per day.";
                      return "You're fairly active. Keep it up and try to reach 10,000 steps daily.";
                    })()}
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Sleep Tab */}
      {activeTab === 'sleep' && (
        <div className="card">
          <h3>Sleep Tracking</h3>
          <form onSubmit={submitSleep}>
            <div className="field"><label>Date & time</label><input type="datetime-local" value={sleepForm.date} onChange={e=>setSleepForm({...sleepForm,date:e.target.value})} required /></div>
            <div className="row">
              <div className="field" style={{flex:1}}><label>Duration (hours)</label><input type="number" step="0.1" placeholder="7.5" value={sleepForm.sleep_duration_hours??''} onChange={e=>setSleepForm({...sleepForm,sleep_duration_hours: Number(e.target.value)})} /></div>
              <div className="field" style={{flex:1}}><label>Quality (1-10)</label><input type="number" min={1} max={10} value={sleepForm.sleep_quality_score??''} onChange={e=>setSleepForm({...sleepForm,sleep_quality_score: Number(e.target.value)})} /></div>
            </div>
            <div className="field"><label>Notes (optional)</label><textarea placeholder="How did you sleep?" value={sleepForm.sleep_notes||''} onChange={e=>setSleepForm({...sleepForm,sleep_notes:e.target.value})} /></div>
            <button className="btn primary" type="submit">Save Sleep</button>
          </form>
          
          <div style={{marginTop: '20px'}}>
            <h4>Sleep History</h4>
            <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '10px'}}>
              <thead>
                <tr style={{borderBottom: '1px solid var(--border)'}}>
                  <th style={{textAlign: 'left', padding: '8px'}}>Date</th>
                  <th style={{textAlign: 'center', padding: '8px'}}>Duration</th>
                  <th style={{textAlign: 'center', padding: '8px'}}>Quality</th>
                  <th style={{textAlign: 'left', padding: '8px'}}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {sleepList.map((s) => (
                  <tr key={s.id} style={{borderBottom: '1px solid var(--border-light)'}}>
                    <td style={{padding: '8px'}}>{new Date(s.date).toLocaleDateString()}</td>
                    <td style={{textAlign: 'center', padding: '8px'}}>{s.sleep_duration_hours ?? '—'}h</td>
                    <td style={{textAlign: 'center', padding: '8px'}}>
                      <span style={{
                        display: 'inline-block',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: s.sleep_quality_score ? (s.sleep_quality_score <= 3 ? '#ff6b6b' : s.sleep_quality_score <= 6 ? '#ffd93d' : '#6bcf7f') : '#ccc',
                        textAlign: 'center',
                        lineHeight: '24px',
                        color: '#fff'
                      }}>
                        {s.sleep_quality_score ?? '—'}
                      </span>
                    </td>
                    <td style={{padding: '8px'}}>{s.sleep_notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Mood Tab */}
      {activeTab === 'mood' && (
        <div className="card">
          <h3>Mood Tracking</h3>
          <form onSubmit={submitMood}>
            <div className="field"><label>Date & time</label><input type="datetime-local" value={moodForm.date} onChange={e=>setMoodForm({...moodForm,date:e.target.value})} required /></div>
            <div className="field"><label>Mood score (1-10)</label><input type="number" min={1} max={10} value={moodForm.mood_score} onChange={e=>setMoodForm({...moodForm,mood_score:Number(e.target.value)})} required /></div>
            <div className="field"><label>Emotions (comma separated)</label><input placeholder="happy, calm, anxious" value={(moodForm.emotions||[]).join(',')} onChange={e=>setMoodForm({...moodForm,emotions:e.target.value? e.target.value.split(',').map(x=>x.trim()).filter(Boolean): undefined})} /></div>
            <div className="row">
              <div className="field" style={{flex:1}}><label>Energy (1-10)</label><input type="number" min={1} max={10} placeholder="7" value={moodForm.energy_level??''} onChange={e=>setMoodForm({...moodForm,energy_level:Number(e.target.value)})} /></div>
              <div className="field" style={{flex:1}}><label>Stress (1-10)</label><input type="number" min={1} max={10} placeholder="3" value={moodForm.stress_level??''} onChange={e=>setMoodForm({...moodForm,stress_level:Number(e.target.value)})} /></div>
            </div>
            <div className="field"><label>Notes (optional)</label><textarea placeholder="What's on your mind?" value={moodForm.notes||''} onChange={e=>setMoodForm({...moodForm,notes:e.target.value})} /></div>
            <button className="btn primary" type="submit">Save Mood</button>
          </form>
          
          <div style={{marginTop: '20px'}}>
            <h4>Mood History</h4>
            <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '10px'}}>
              <thead>
                <tr style={{borderBottom: '1px solid var(--border)'}}>
                  <th style={{textAlign: 'left', padding: '8px'}}>Date</th>
                  <th style={{textAlign: 'center', padding: '8px'}}>Mood</th>
                  <th style={{textAlign: 'left', padding: '8px'}}>Emotions</th>
                  <th style={{textAlign: 'left', padding: '8px'}}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {moodList.map((m) => (
                  <tr key={m.id} style={{borderBottom: '1px solid var(--border-light)'}}>
                    <td style={{padding: '8px'}}>{new Date(m.date).toLocaleDateString()}</td>
                    <td style={{textAlign: 'center', padding: '8px'}}>
                      <span style={{
                        display: 'inline-block',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: m.mood_score <= 3 ? '#ff6b6b' : m.mood_score <= 6 ? '#ffd93d' : '#6bcf7f',
                        textAlign: 'center',
                        lineHeight: '24px',
                        color: '#fff'
                      }}>
                        {m.mood_score}
                      </span>
                    </td>
                    <td style={{padding: '8px'}}>{m.emotions?.join(', ') || '—'}</td>
                    <td style={{padding: '8px'}}>{m.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Health Metrics Tab */}
      {activeTab === 'metrics' && (
        <div className="card">
          <h3>Health Metrics</h3>
          <form onSubmit={submitMetric}>
            <div className="field"><label>Date & time</label><input type="datetime-local" value={metricForm.date} onChange={e=>setMetricForm({...metricForm,date:e.target.value})} required /></div>
            <div className="row">
              <div className="field" style={{flex:1}}><label>Type</label><select value={metricForm.metric_type} onChange={e=>setMetricForm({...metricForm,metric_type:e.target.value})} required>
                <option value="steps">Steps</option>
                <option value="weight">Weight</option>
                <option value="heart_rate">Heart Rate</option>
                <option value="exercise_minutes">Exercise (minutes)</option>
                <option value="water_intake">Water (glasses)</option>
                <option value="other">Other</option>
              </select></div>
              <div className="field" style={{flex:1}}><label>Value</label><input type="number" step="0.1" placeholder="1000" value={metricForm.value} onChange={e=>setMetricForm({...metricForm,value:Number(e.target.value)})} required /></div>
            </div>
            <div className="field"><label>Unit (optional)</label><input placeholder="steps, kg, bpm, min, glasses" value={metricForm.unit||''} onChange={e=>setMetricForm({...metricForm,unit:e.target.value})} /></div>
            <div className="field"><label>Notes (optional)</label><textarea placeholder="Any additional notes" value={metricForm.notes||''} onChange={e=>setMetricForm({...metricForm,notes:e.target.value})} /></div>
            <button className="btn primary" type="submit">Save Metric</button>
          </form>
          
          <div style={{marginTop: '20px'}}>
            <h4>Metrics History</h4>
            <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '10px'}}>
              <thead>
                <tr style={{borderBottom: '1px solid var(--border)'}}>
                  <th style={{textAlign: 'left', padding: '8px'}}>Date</th>
                  <th style={{textAlign: 'left', padding: '8px'}}>Type</th>
                  <th style={{textAlign: 'right', padding: '8px'}}>Value</th>
                  <th style={{textAlign: 'left', padding: '8px'}}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {metricList.map((h) => (
                  <tr key={h.id} style={{borderBottom: '1px solid var(--border-light)'}}>
                    <td style={{padding: '8px'}}>{new Date(h.date).toLocaleDateString()}</td>
                    <td style={{padding: '8px', textTransform: 'capitalize'}}>{h.metric_type.replace('_', ' ')}</td>
                    <td style={{textAlign: 'right', padding: '8px'}}>{h.value}{h.unit ? ` ${h.unit}` : ''}</td>
                    <td style={{padding: '8px'}}>{h.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p style={{color:'var(--muted)', marginTop: '20px'}}>Note: Your AI companion uses your recent mood and sleep data to personalize responses.</p>
    </div>
  )
}



