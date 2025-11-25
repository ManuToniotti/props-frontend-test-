import { useEffect, useState } from 'react'
import { QuoteMarquee } from './floating-icons'
import { PenLine, Github, Star, Menu, X } from 'lucide-react'
import { SunDustOverlay } from '../layout/SunDustOverlay'

export function LandingPage() {
  const [stars, setStars] = useState<number | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    fetch('https://api.github.com/repos/propsto/props.to')
      .then(res => res.json())
      .then(data => setStars(data.stargazers_count))
      .catch(console.error)
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <div className="landing-page">
      <SunDustOverlay />
      
      {/* Header */}
      <header className="landing-header">
        <div className="header-left">
          <img src="/logo-props.png" alt="Props" className="header-logo" />
        </div>
        
        {/* Desktop Nav */}
        <nav className="header-right">
          <a href="https://github.com/propsto/props.to" target="_blank" rel="noopener noreferrer" className="nav-link github-button">
            <Github size={16} />
            <span className="github-text">Star on GitHub</span>
            {stars !== null && (
              <span className="github-stars">
                <Star size={12} fill="currentColor" />
                {stars}
              </span>
            )}
          </a>
          <button className="nav-link">Request early access</button>
          <button className="nav-link">About the project</button>
          <button className="nav-link">Contact</button>
        </nav>

        {/* Mobile Nav Controls */}
        <div className="mobile-nav-controls">
          <a href="https://github.com/propsto/props.to" target="_blank" rel="noopener noreferrer" className="nav-link github-button mobile-github">
             <Github size={16} />
             {stars !== null && (
              <span className="github-stars-mobile">
                {stars}
              </span>
            )}
          </a>
          <button className="burger-button" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <a href="https://github.com/propsto/props.to" target="_blank" rel="noopener noreferrer" className="mobile-nav-link">
              <Github size={20} />
              Star on GitHub
            </a>
            <button className="mobile-nav-link">Request early access</button>
            <button className="mobile-nav-link">About the project</button>
            <button className="mobile-nav-link">Contact</button>
          </nav>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero-section">
        {/* Hero Content */}
        <div className="hero-content">
          
          {/* Main Heading */}
          <h1 className="hero-title">
            Own your feedback. Watch
            <br />
            your potential <span className="bloom">bloom.</span>
          </h1>
          
          {/* Subtitle */}
          <p className="hero-subtitle">
            Feedback on the internet is currently a lost cause. We make it portable. Collect your
            <br />
            recognition from your boss, your GitHub, or your friends in one universal passport.
          </p>
          
          {/* Hand Hero Image */}
          <img 
            src="/hand-hero.png" 
            alt="Hand holding a pen" 
            className="hand-hero-image"
          />

          {/* CTA Button */}
          <button className="hero-cta">
            Claim your Profile
          </button>

          {/* Write Props Button */}
          <button className="write-props-cta">
            <PenLine size={16} />
            Write a props
          </button>
        </div>

        {/* Quote Marquee */}
        <div className="marquee-section">
          <QuoteMarquee />
        </div>
      </section>

      <style>{`
        /* Hide scrollbar globally when on landing page */
        html, body {
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
          background-color: #FBFBFA; /* Match landing page background for Safari overscroll */
        }
        
        html::-webkit-scrollbar, body::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        .landing-page {
          min-height: 100vh;
          background: #FBFBFA;
          font-family: system-ui, -apple-system, sans-serif;
          overflow-x: hidden;
        }

        /* Header */
        .landing-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 32px;
          position: relative;
          z-index: 50;
        }

        .header-logo {
          width: 40px;
          height: 40px;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .mobile-nav-controls {
          display: none;
        }

        .nav-link {
          background: transparent;
          border: none;
          font-size: 0.9rem;
          color: #6b7280;
          cursor: pointer;
          transition: color 0.2s;
          font-weight: 500;
          text-decoration: none;
          display: flex;
          align-items: center;
        }

        .nav-link:hover {
          color: #1a1a1a;
        }

        .github-button {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f3f4f6;
          padding: 6px 12px;
          border-radius: 6px;
          color: #374151;
          transition: all 0.2s;
        }

        .github-button:hover {
          background: #e5e7eb;
          color: #111827;
        }

        .github-text {
          font-weight: 500;
        }

        .github-stars {
          display: flex;
          align-items: center;
          gap: 4px;
          padding-left: 8px;
          margin-left: 8px;
          border-left: 1px solid #d1d5db;
          font-size: 0.85rem;
        }

        .burger-button {
          background: transparent;
          border: none;
          padding: 4px;
          cursor: pointer;
          color: #374151;
        }

        /* Mobile Menu */
        .mobile-menu {
          position: fixed;
          top: 80px; /* Below header */
          left: 0;
          width: 100%;
          height: calc(100vh - 80px);
          background: #FBFBFA;
          z-index: 49;
          padding: 24px;
          animation: slideDown 0.2s ease-out;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .mobile-nav-link {
          background: transparent;
          border: none;
          font-size: 1.1rem;
          color: #374151;
          text-align: left;
          padding: 12px 0;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        /* Hero Section */
        .hero-section {
          min-height: calc(100vh - 80px);
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          padding: 20px 24px 0;
        }

        .hero-content {
          text-align: center;
          position: relative;
          z-index: 10;
          max-width: 1000px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Main Heading */
        .hero-title {
          font-family: 'Instrument Serif', 'Times New Roman', Georgia, serif;
          font-size: clamp(3.5rem, 8vw, 6.5rem);
          font-weight: 400;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: #848483;
          margin: 0 0 20px 0;
        }

        .bloom {
          font-style: italic;
          position: relative;
          display: inline-block;
          color: #1a1a1a;
        }

        .bloom::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 0.15em;
          background: url('/greenUnderline.svg') no-repeat;
          background-size: 100% 100%;
        }

        /* Subtitle */
        .hero-subtitle {
          font-size: 1rem;
          color: #4b5563;
          line-height: 1.7;
          margin: 0 0 24px 0;
          max-width: 600px;
        }

        /* Hand Hero Image */
        .hand-hero-image {
          width: 280px;
          height: auto;
          margin-bottom: 24px;
        }

        /* CTA Button */
        .hero-cta {
          position: relative;
          z-index: 10;
          background: radial-gradient(120.76% 120.77% at 50% 50%, #0e0e0e 0%, #747474 100%);
          color: white;
          border: none;
          padding: 14px 32px;
          border-radius: 33.5px;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 
            0 6px 8px rgba(0, 0, 0, 0.3), 
            0 20px 25px rgba(0, 0, 0, 0.35), 
            0 50px 60px rgba(0, 0, 0, 0.25), 
            0 100px 120px rgba(0, 0, 0, 0.15);
        }

        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 
            0 8px 10px rgba(0, 0, 0, 0.35), 
            0 24px 30px rgba(0, 0, 0, 0.4), 
            0 55px 65px rgba(0, 0, 0, 0.3), 
            0 105px 125px rgba(0, 0, 0, 0.18);
        }

        .write-props-cta {
          display: flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: none;
          color: #6b7280;
          font-size: 0.95rem;
          margin-top: 20px;
          cursor: pointer;
          position: relative;
          z-index: 0;
          transition: all 0.2s;
          padding: 8px 16px;
          border-radius: 20px;
        }

        .write-props-cta:hover {
          color: #1a1a1a;
          background: rgba(0, 0, 0, 0.03);
        }

        /* Marquee Section */
        .marquee-section {
          width: 100%;
          margin-top: 12px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .landing-header {
            padding: 16px 20px;
          }

          .header-right {
            display: none;
          }
          
          .mobile-nav-controls {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .mobile-github {
            padding: 6px 8px;
          }
          
          .github-stars-mobile {
            font-size: 0.85rem;
            font-weight: 500;
          }

          .hero-section {
            padding: 20px 20px 0;
            min-height: auto;
          }

          .hero-title {
            font-size: 2.5rem; /* Smaller font on mobile */
            margin-bottom: 16px;
          }

          .hero-subtitle {
            font-size: 0.9rem; /* Smaller subtitle */
            margin-bottom: 20px;
            padding: 0 10px;
          }

          .hero-subtitle br {
            display: none;
          }

          .hand-hero-image {
            width: 240px;
            margin-bottom: 24px;
          }

          .hero-cta {
            padding: 12px 24px;
            font-size: 0.9rem;
            width: auto; /* Not full width, but less wide */
            min-width: 200px;
            max-width: 260px;
          }

          .landing-page {
            min-height: 100dvh;
          }
        }
      `}</style>
    </div>
  )
}
