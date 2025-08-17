import React from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🔧 Professional Repair Services</span>
          </div>
          <h1 className="hero-title">
            Your Devices, <span className="highlight">Our Passion</span>
          </h1>
          <p className="hero-subtitle">
            Fast, professional, and reliable repairs for all your digital devices. 
            From iPhones to game consoles, we fix it all with quality guaranteed.
          </p>
          <div className="hero-actions">
            <Link to="/#services" className="btn btn-primary">
              <span>View Services</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <span>Get Free Quote</span>
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">24h</span>
              <span className="stat-label">Fast Repair</span>
            </div>
            <div className="stat">
              <span className="stat-number">90</span>
              <span className="stat-label">Days Warranty</span>
            </div>
            <div className="stat">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="device-stack">
            <div className="device device-1">📱</div>
            <div className="device device-2">💻</div>
            <div className="device device-3">🎮</div>
            <div className="device device-4">📟</div>
          </div>
          <div className="floating-elements">
            <div className="element element-1">⚡</div>
            <div className="element element-2">🛠️</div>
            <div className="element element-3">✅</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
