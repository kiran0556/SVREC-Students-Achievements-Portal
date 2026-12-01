import { useState, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, TrendingUp, Users, Globe, ArrowRight, Sparkles } from 'lucide-react';
import trophyImage from '../assets/images/trophy-realistic2.png';
import './Hero.css';

// Keep the 3D canvas available for future swap-in
// const Trophy3D = lazy(() => import('./Trophy3D'));

const Hero = () => {
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      {/* Premium Background System */}
      <div className="hero-background">
        <div className="bg-gradient-base"></div>
        <div className="bg-radial-blue"></div>
        <div className="bg-radial-gold"></div>
        <div className="bg-radial-center"></div>
        <div className="bg-grid-pattern"></div>
        <div className="bg-light-rays"></div>
      </div>

      <div className="hero-container">
        <div className="hero-main-content">
          {/* Left: Premium Typography & CTA */}
          <div className="hero-content-left">
            <div className="hero-badge-premium">
              <Sparkles size={16} className="badge-icon" />
              <span>Showcasing Talent. Celebrating Success.</span>
            </div>
            
            <h1 className="hero-title-massive">
              Celebrating<br />
              <span className="title-gradient-gold">Every Achievement</span>
            </h1>
            
            <p className="hero-description-large">
              From outstanding coding triumphs to placement milestones,<br className="hide-mobile" />
              we celebrate the hard work and success of our talented students.
            </p>
            
            <div className="hero-cta-buttons">
              <button className="btn-hero-primary" onClick={() => navigate('/achievements')}>
                <span>Explore Achievements</span>
                <ArrowRight size={20} />
              </button>
              <button className="btn-hero-outline" onClick={() => navigate('/leaderboard')}>
                View Leaderboard
              </button>
            </div>

            {/* Compact Stats Below CTA */}
            <div className="hero-mini-stats">
              <div className="mini-stat">
                <div className="mini-stat-number">1200+</div>
                <div className="mini-stat-label">Achievements</div>
              </div>
              <div className="mini-stat-divider"></div>
              <div className="mini-stat">
                <div className="mini-stat-number">300+</div>
                <div className="mini-stat-label">Placements</div>
              </div>
              <div className="mini-stat-divider"></div>
              <div className="mini-stat">
                <div className="mini-stat-number">850+</div>
                <div className="mini-stat-label">Certifications</div>
              </div>
            </div>
          </div>

          {/* Right: LARGE "BLASTING" TROPHY */}
          <div 
            className="hero-trophy-stage"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Atmospheric Effects */}
            <div className={`trophy-atmosphere ${isPaused ? 'paused' : ''}`}>
              <div className="trophy-glow-primary"></div>
              <div className="trophy-glow-secondary"></div>
              <div className="trophy-rays"></div>
            </div>

            {/* Main Trophy Container — premium pseudo-3D presentation */}
            <div className={`trophy-display-wrapper ${isPaused ? 'paused' : ''}`}>
              {/* Light sweep overlay — adds metallic sheen animation */}
              <div className="trophy-light-sweep" />
              {/* The exact supplied trophy image — black bg blends via screen */}
              <img
                src={trophyImage}
                alt="Championship Trophy"
                className="trophy-hero-image"
                draggable="false"
              />
              {/* Reflective glow pulse beneath trophy */}
              <div className="trophy-reflection-glow" />
            </div>

            {/* Celebration Blast Particles - 30 particles */}
            <div className={`trophy-floating-elements ${isPaused ? 'paused' : ''}`}>
              {/* Gold Particles - Sparks */}
              <div className="floating-particle gold-spark particle-1"></div>
              <div className="floating-particle gold-spark particle-2"></div>
              <div className="floating-particle gold-spark particle-3"></div>
              <div className="floating-particle gold-spark particle-4"></div>
              <div className="floating-particle gold-spark particle-5"></div>
              <div className="floating-particle gold-spark particle-6"></div>
              <div className="floating-particle gold-spark particle-7"></div>
              <div className="floating-particle gold-spark particle-8"></div>
              
              {/* Blue Particles - Light Bursts */}
              <div className="floating-particle blue-burst particle-9"></div>
              <div className="floating-particle blue-burst particle-10"></div>
              <div className="floating-particle blue-burst particle-11"></div>
              <div className="floating-particle blue-burst particle-12"></div>
              <div className="floating-particle blue-burst particle-13"></div>
              <div className="floating-particle blue-burst particle-14"></div>
              <div className="floating-particle blue-burst particle-15"></div>
              <div className="floating-particle blue-burst particle-16"></div>
              
              {/* Confetti-like Elements */}
              <div className="floating-particle confetti particle-17"></div>
              <div className="floating-particle confetti particle-18"></div>
              <div className="floating-particle confetti particle-19"></div>
              <div className="floating-particle confetti particle-20"></div>
              <div className="floating-particle confetti particle-21"></div>
              <div className="floating-particle confetti particle-22"></div>
              
              {/* Light Trails */}
              <div className="floating-particle light-trail particle-23"></div>
              <div className="floating-particle light-trail particle-24"></div>
              <div className="floating-particle light-trail particle-25"></div>
              <div className="floating-particle light-trail particle-26"></div>
              
              {/* Additional Mixed Particles */}
              <div className="floating-particle gold-spark particle-27"></div>
              <div className="floating-particle blue-burst particle-28"></div>
              <div className="floating-particle confetti particle-29"></div>
              <div className="floating-particle light-trail particle-30"></div>
            </div>

            {/* Dynamic Shadow */}
            <div className="trophy-dynamic-shadow"></div>
          </div>
        </div>
      </div>

      {/* Statistics Showcase Section */}
      <div className="hero-stats-showcase">
        <div className="hero-container">
          <div className="stats-grid-premium">
            <div className="stat-card-premium">
              <div className="stat-icon-wrapper">
                <Award size={32} strokeWidth={2} />
              </div>
              <div className="stat-content">
                <div className="stat-number-large">1200+</div>
                <div className="stat-label-text">Achievements</div>
                <div className="stat-description">National & international recognition</div>
              </div>
            </div>

            <div className="stat-card-premium">
              <div className="stat-icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M2 12h20"/>
                  <circle cx="12" cy="12" r="5"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-number-large">850+</div>
                <div className="stat-label-text">Certifications</div>
                <div className="stat-description">Industry-recognized credentials</div>
              </div>
            </div>

            <div className="stat-card-premium">
              <div className="stat-icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-number-large">500+</div>
                <div className="stat-label-text">Coding Ranks</div>
                <div className="stat-description">Competitive programming excellence</div>
              </div>
            </div>

            <div className="stat-card-premium">
              <div className="stat-icon-wrapper">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-number-large">300+</div>
                <div className="stat-label-text">Placements</div>
                <div className="stat-description">Top companies & dream offers</div>
              </div>
            </div>

            <div className="stat-card-premium">
              <div className="stat-icon-wrapper">
                <TrendingUp size={32} strokeWidth={2} />
              </div>
              <div className="stat-content">
                <div className="stat-number-large">250+</div>
                <div className="stat-label-text">Internships</div>
                <div className="stat-description">Industry experience & learning</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="hero-values-section">
        <div className="hero-container">
          <div className="values-grid">
            <div className="value-card-premium">
              <div className="value-icon-circle">
                <Award size={28} strokeWidth={2.5} />
              </div>
              <h3 className="value-title">Recognize<br/>Achievements</h3>
              <p className="value-description">Celebrate every milestone and achievement of our talented students</p>
            </div>

            <div className="value-card-premium">
              <div className="value-icon-circle">
                <TrendingUp size={28} strokeWidth={2.5} />
              </div>
              <h3 className="value-title">Track & Showcase<br/>Progress</h3>
              <p className="value-description">Monitor and display comprehensive growth and development journey</p>
            </div>

            <div className="value-card-premium">
              <div className="value-icon-circle">
                <Users size={28} strokeWidth={2.5} />
              </div>
              <h3 className="value-title">Inspire & Motivate<br/>Peers</h3>
              <p className="value-description">Build a community of excellence and mutual inspiration</p>
            </div>

            <div className="value-card-premium">
              <div className="value-icon-circle">
                <Globe size={28} strokeWidth={2.5} />
              </div>
              <h3 className="value-title">Build Strong<br/>College Profile</h3>
              <p className="value-description">Create lasting impact and recognition in the industry</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
