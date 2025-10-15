import { useEffect, useRef, useState } from 'react'
import { api } from '@/api/client'
import { 
  Send, 
  Bot, 
  User, 
  MoreVertical, 
  Trash2, 
  Download,
  Smile,
  Paperclip,
  Mic,
  MicOff,
  Loader2,
  Volume2,
  VolumeX
} from 'lucide-react'

type Msg = { 
  id?: number
  content: string
  is_user_message: boolean
  timestamp?: string
  emotion_detected?: string
  sentiment_score?: number
}

export default function Chat() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Msg[]>([])
  const boxRef = useRef<HTMLDivElement>(null)
  const [typing, setTyping] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)
  const [speechSynthesis, setSpeechSynthesis] = useState<any>(null)
  const [currentUtterance, setCurrentUtterance] = useState<any>(null)
  const [speakingMessageId, setSpeakingMessageId] = useState<number | null>(null)

  const quickPrompts = [
    "How are you feeling today?",
    "I'm feeling anxious",
    "Help me with stress management",
    "Tell me about mindfulness",
    "I need someone to talk to"
  ]

  async function load() {
    try {
      setIsLoading(true)
      const { data } = await api.get('/api/chat/history?limit=50')
      setMessages(data.reverse())
    } catch (error) {
      console.error('Error loading chat history:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  useEffect(() => { 
    boxRef.current?.scrollTo({ top: 1e9, behavior: 'smooth' }) 
  }, [messages])

  // Initialize speech recognition and synthesis
  useEffect(() => {
    // Check for speech recognition support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      try {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        const recognitionInstance = new SpeechRecognition()
        
        recognitionInstance.continuous = false
        recognitionInstance.interimResults = true
        recognitionInstance.lang = 'en-US'
        recognitionInstance.maxAlternatives = 1
        
        recognitionInstance.onstart = () => {
          console.log('Speech recognition started')
          setIsListening(true)
        }
        
        recognitionInstance.onresult = (event: any) => {
          console.log('Speech recognition result:', event)
          let finalTranscript = ''
          let interimTranscript = ''
          
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += transcript
            } else {
              interimTranscript += transcript
            }
          }
          
          if (finalTranscript) {
            // Only add final transcript once
            setInput(finalTranscript)
            setIsListening(false)
          } else if (interimTranscript) {
            // Show interim results in real-time (temporary)
            setInput(interimTranscript)
          }
        }
        
        recognitionInstance.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
          
          // Handle specific errors
          if (event.error === 'not-allowed') {
            alert('Microphone access denied. Please allow microphone access and try again.')
          } else if (event.error === 'no-speech') {
            console.log('No speech detected')
          } else if (event.error === 'audio-capture') {
            alert('No microphone found. Please check your microphone connection.')
          }
        }
        
        recognitionInstance.onend = () => {
          console.log('Speech recognition ended')
          setIsListening(false)
        }
        
        recognitionInstance.onnomatch = () => {
          console.log('No speech was recognized')
          setIsListening(false)
        }
        
        setRecognition(recognitionInstance)
        setSpeechSupported(true)
      } catch (error) {
        console.error('Error initializing speech recognition:', error)
        setSpeechSupported(false)
      }
    } else {
      console.log('Speech recognition not supported in this browser')
      setSpeechSupported(false)
    }

    // Check for speech synthesis support
    if ('speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis)
    }
  }, [])

  async function send() {
    if (!input.trim()) return
    
    const user: Msg = {
      content: input,
      is_user_message: true,
      timestamp: new Date().toISOString()
    }
    
    setMessages(prev => [...prev, user])
    setInput('')
    setTyping(true)
    
    try {
      const { data } = await api.post('/api/chat/send', {
        content: user.content,
        message_type: 'text'
      })
      
      const aiMessage = {
        content: data.message,
        is_user_message: false,
        timestamp: new Date().toISOString(),
        emotion_detected: data.emotion_detected,
        sentiment_score: data.sentiment_score
      }
      
      setMessages(prev => [...prev, aiMessage])
      
      // Auto-speak AI responses
      if (speechSynthesis) {
        setTimeout(() => {
          speakText(data.message, messages.length) // Use message index as ID
        }, 500) // Small delay to ensure message is displayed
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setMessages(prev => [...prev, {
        content: "I'm sorry, I'm having trouble responding right now. Please try again.",
        is_user_message: false,
        timestamp: new Date().toISOString()
      }])
    } finally {
      setTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  // Speech recognition functions
  const startListening = () => {
    if (recognition && !isListening) {
      try {
        // Clear input before starting
        setInput('')
        recognition.start()
        console.log('Starting speech recognition...')
      } catch (error) {
        console.error('Error starting speech recognition:', error)
        alert('Failed to start voice input. Please try again.')
      }
    }
  }

  const stopListening = () => {
    if (recognition && isListening) {
      try {
        recognition.stop()
        console.log('Stopping speech recognition...')
      } catch (error) {
        console.error('Error stopping speech recognition:', error)
      }
    }
  }

  // Text-to-speech function with play/pause toggle
  const speakText = (text: string, messageId: number) => {
    if (speechSynthesis) {
      // If already speaking this message, toggle pause/resume
      if (isSpeaking && speakingMessageId === messageId) {
        if (speechSynthesis.paused) {
          speechSynthesis.resume()
        } else {
          speechSynthesis.pause()
        }
        return
      }
      
      // If speaking a different message, stop current and start new
      if (isSpeaking) {
        speechSynthesis.cancel()
      }
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 0.8
      
      utterance.onstart = () => {
        setIsSpeaking(true)
        setSpeakingMessageId(messageId)
        setCurrentUtterance(utterance)
      }
      
      utterance.onend = () => {
        setIsSpeaking(false)
        setSpeakingMessageId(null)
        setCurrentUtterance(null)
      }
      
      utterance.onerror = () => {
        setIsSpeaking(false)
        setSpeakingMessageId(null)
        setCurrentUtterance(null)
      }
      
      speechSynthesis.speak(utterance)
    }
  }

  // Stop speech synthesis
  const stopSpeaking = () => {
    if (speechSynthesis) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
      setSpeakingMessageId(null)
      setCurrentUtterance(null)
    }
  }

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt)
  }

  const clearChat = async () => {
    try {
      await api.delete('/api/chat/history')
      setMessages([])
      setShowMenu(false)
    } catch (error) {
      console.error('Error clearing chat:', error)
    }
  }

  const exportChat = () => {
    const chatData = messages.map(msg => ({
      timestamp: msg.timestamp,
      sender: msg.is_user_message ? 'You' : 'Mindy',
      message: msg.content
    }))
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mentara-chat-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const getEmotionIcon = (emotion?: string) => {
    if (!emotion) return null
    
    const emotionIcons: { [key: string]: string } = {
      'happy': '😊',
      'sad': '😢',
      'anxious': '😰',
      'angry': '😠',
      'calm': '😌',
      'excited': '🤗'
    }
    
    return emotionIcons[emotion.toLowerCase()] || '😊'
  }

  const getSentimentColor = (score?: number) => {
    if (!score) return 'var(--muted)'
    if (score > 0.3) return '#4ade80' // positive
    if (score < -0.3) return '#f87171' // negative
    return '#fbbf24' // neutral
  }

  if (isLoading) {
    return (
      <div className="container">
        <div className="chat-loading">
          <Loader2 className="w-8 h-8 animate-spin" />
          <p>Loading your conversation with Mindy...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="chat-container">
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-title">
            <div className="mindy-avatar">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2>Chat with Mindy</h2>
              <p>Your AI wellness companion</p>
            </div>
          </div>
          <div className="chat-actions">
            <button 
              className="action-btn"
              onClick={() => setShowMenu(!showMenu)}
              title="More options"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
            {showMenu && (
              <div className="chat-menu">
                <button onClick={clearChat} className="menu-item">
                  <Trash2 className="w-4 h-4" />
                  Clear Chat
                </button>
                <button onClick={exportChat} className="menu-item">
                  <Download className="w-4 h-4" />
                  Export Chat
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Prompts */}
        {messages.length === 0 && (
          <div className="quick-prompts">
            <h3>Start a conversation</h3>
            <div className="prompts-grid">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  className="prompt-btn"
                  onClick={() => handleQuickPrompt(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="chat-messages" ref={boxRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.is_user_message ? 'user' : 'ai'}`}>
              <div className="message-avatar">
                {msg.is_user_message ? (
                  <User className="w-5 h-5" />
                ) : (
                  <Bot className="w-5 h-5" />
                )}
              </div>
              <div className="message-content">
                <div className="message-bubble">
                  <p>{msg.content}</p>
                  {msg.emotion_detected && (
                    <div className="emotion-indicator">
                      <span className="emotion-icon">{getEmotionIcon(msg.emotion_detected)}</span>
                      <span className="emotion-text">Detected: {msg.emotion_detected}</span>
                    </div>
                  )}
                  {!msg.is_user_message && speechSynthesis && (
                    <div className="message-actions">
                      <button 
                        className="speak-btn"
                        onClick={() => speakText(msg.content, i)}
                        title={isSpeaking && speakingMessageId === i ? "Pause/Resume" : "Read aloud"}
                      >
                        {isSpeaking && speakingMessageId === i ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>
                  )}
                </div>
                <div className="message-meta">
                  <span className="timestamp">
                    {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString() : ''}
                  </span>
                  {msg.sentiment_score && (
                    <span 
                      className="sentiment-score"
                      style={{ color: getSentimentColor(msg.sentiment_score) }}
                    >
                      {msg.sentiment_score > 0 ? '😊' : msg.sentiment_score < 0 ? '😔' : '😐'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {typing && (
            <div className="message ai">
              <div className="message-avatar">
                <Bot className="w-5 h-5" />
              </div>
              <div className="message-content">
                <div className="message-bubble typing">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="typing-text">Mindy is typing...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="chat-input-container">
          <div className="chat-input-wrapper">
            <button className="input-action-btn" title="Attach file">
              <Paperclip className="w-5 h-5" />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message to Mindy..."
              className="chat-input"
              rows={1}
            />
            {speechSupported && (
              <button 
                className={`input-action-btn ${isListening ? 'listening' : ''}`}
                onClick={isListening ? stopListening : startListening}
                title={isListening ? "Stop listening" : "Start voice input"}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            )}
            <button 
              className="send-btn"
              onClick={send}
              disabled={!input.trim()}
              title="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="input-hint">
            Press Enter to send, Shift+Enter for new line
            {speechSupported && (
              <span className="speech-hint">
                {isListening ? '🎤 Listening...' : '• Click mic to speak'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}



