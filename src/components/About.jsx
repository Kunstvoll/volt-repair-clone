import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-badge">Why Choose Us</div>
            <h2>Trusted by Thousands of Happy Customers</h2>
            <p className="about-lead">
              We're not just another repair shop. We're your device's best friend when things go wrong. 
              With over a decade of experience, we've fixed everything from cracked screens to complex motherboard issues.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <div className="feature-content">
                  <h3>Lightning Fast</h3>
                  <p>Most repairs completed same-day or within 24 hours</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🛡️</div>
                <div className="feature-content">
                  <h3>Warranty Guaranteed</h3>
                  <p>90-day warranty on all repairs and parts</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">💎</div>
                <div className="feature-content">
                  <h3>Premium Quality</h3>
                  <p>Only genuine and high-quality replacement parts</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🔧</div>
                <div className="feature-content">
                  <h3>Expert Team</h3>
                  <p>Certified technicians with years of experience</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📱</div>
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Devices Fixed</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-number">4.9</div>
                <div className="stat-label">Customer Rating</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏰</div>
                <div className="stat-number">24h</div>
                <div className="stat-label">Average Turnaround</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-number">99%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
            
            <div className="trust-badges">
              <div className="badge">🔒 Secure</div>
              <div className="badge">💯 Reliable</div>
              <div className="badge">🚀 Fast</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
