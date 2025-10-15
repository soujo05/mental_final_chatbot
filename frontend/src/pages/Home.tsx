import { Link } from 'react-router-dom'
import { 
  Heart, 
  Bot, 
  BarChart3, 
  Moon, 
  Star,
  MessageCircle,
  Sparkles
} from 'lucide-react'

export default function Home(){
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Talk. Reflect. <span className="accent">Heal.</span>
            </h1>
            <p className="hero-subtitle">
              With Mindy — your AI companion for mental wellness. Experience personalized emotional support anytime, anywhere.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn primary">
                <Sparkles className="w-4 h-4" />
                Get Started
              </Link>
              <Link to="/login" className="btn secondary">
                Sign In
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="breathing-circle"></div>
            <div className="floating-elements">
              <div className="floating-heart">💚</div>
              <div className="floating-star">✨</div>
              <div className="floating-moon">🌙</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Powerful Features for Your <span className="accent">Mental Wellness</span></h2>
            <p>Discover comprehensive tools designed to support your mental health journey with personalized insights and AI-powered guidance.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon mood-tracking">
                <Heart className="w-6 h-6" />
              </div>
              <h3>Mood Tracking</h3>
              <p>Track your emotions and discover patterns in your mental wellness journey.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon ai-companion">
                <Bot className="w-6 h-6" />
              </div>
              <h3>AI Companion</h3>
              <p>Chat with Mindy, your personal AI wellness companion available 24/7.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon wellness-insights">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3>Wellness Insights</h3>
              <p>Get personalized insights and recommendations based on your data.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon sleep-activity">
                <Moon className="w-6 h-6" />
              </div>
              <h3>Sleep & Activity</h3>
              <p>Monitor your sleep patterns and daily activities for better wellness.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>How Mentara Works</h2>
            <p>Simple steps to start your mental wellness journey with AI-powered support</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">
                <div className="icon-bg signup">
                  <span>👋</span>
                </div>
              </div>
              <h3>Sign Up & Meet Mindy</h3>
              <p>Create your account and get introduced to Mindy, your personal AI wellness companion.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">
                <div className="icon-bg mood">
                  <Heart className="w-6 h-6" />
                </div>
              </div>
              <h3>Track Your Mood</h3>
              <p>Log your daily emotions and activities to help Mindy understand your patterns.</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">
                <div className="icon-bg insights">
                  <span>💡</span>
                </div>
              </div>
              <h3>Get Personalized Insights</h3>
              <p>Receive AI-powered recommendations and support tailored to your unique needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Users Say</h2>
            <p>Real stories from people who found peace and support with Mentara</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face" alt="Sarah Johnson" />
                </div>
                <div className="user-info">
                  <h4>Sarah Johnson</h4>
                  <span>Marketing Manager</span>
                </div>
              </div>
              <blockquote>
                "Mentara has been a game-changer for my mental health. Mindy feels like a real friend who truly understands me."
              </blockquote>
              <div className="rating">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="Michael Chen" />
                </div>
                <div className="user-info">
                  <h4>Michael Chen</h4>
                  <span>Software Developer</span>
                </div>
              </div>
              <blockquote>
                "The mood tracking feature helped me identify stress patterns I never noticed. The insights are incredibly valuable."
              </blockquote>
              <div className="rating">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" alt="Emily Rodriguez" />
                </div>
                <div className="user-info">
                  <h4>Emily Rodriguez</h4>
                  <span>Teacher</span>
                </div>
              </div>
              <blockquote>
                "Having 24/7 access to emotional support through Mindy has made such a difference in managing my daily stress."
              </blockquote>
              <div className="rating">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Wellness Journey?</h2>
            <p>Join thousands of users who have found peace, support, and growth with Mentara. Your mental health matters.</p>
            <div className="cta-actions">
              <Link to="/register" className="btn primary large">
                <Sparkles className="w-5 h-5" />
                Get Started
              </Link>
              <Link to="/chat" className="btn secondary large">
                <MessageCircle className="w-5 h-5" />
                Try Chat Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}




