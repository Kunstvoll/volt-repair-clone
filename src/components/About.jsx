import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2>Why Choose Volt Repair Shop?</h2>
            <p>
              At Volt Repair Shop, we specialize in professional device repair services with over 10 years 
              of experience in the industry. Our expert technicians use only high-quality parts and provide 
              fast, reliable repairs with warranty coverage.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <div className="feature-content">
                  <h3>Fast Turnaround</h3>
                  <p>Most repairs completed within 24-48 hours</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🛡️</div>
                <div className="feature-content">
                  <h3>Quality Guarantee</h3>
                  <p>All repairs come with 90-day warranty</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">💎</div>
                <div className="feature-content">
                  <h3>Premium Parts</h3>
                  <p>We use only high-quality replacement parts</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🔧</div>
                <div className="feature-content">
                  <h3>Expert Technicians</h3>
                  <p>Certified professionals with years of experience</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Devices Repaired</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">90 Days</div>
              <div className="stat-label">Warranty Period</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
