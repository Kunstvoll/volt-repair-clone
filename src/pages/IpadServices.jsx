import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const IpadServices = () => {
  const iPadServices = [
    {
      title: 'iPad Screen Repair',
      description: 'Professional screen and digitizer replacement for all iPad models.',
      price: 'From €149',
      features: ['LCD & digitizer replacement', 'Touch functionality restored', '90-day warranty', 'Expert installation'],
      image: '📟'
    },
    {
      title: 'iPad Charging Port Repair',
      description: 'Fix charging issues with Lightning or USB-C port replacement.',
      price: 'From €89',
      features: ['Lightning/USB-C port replacement', 'Charging flex cable repair', 'Power management fix', 'Quality testing'],
      image: '🔌'
    },
    {
      title: 'iPad Home Button Repair',
      description: 'Restore home button functionality on older iPad models.',
      price: 'From €69',
      features: ['Home button replacement', 'Touch ID restoration', 'Functionality testing', 'Precision installation'],
      image: '🏠'
    },
    {
      title: 'iPad Battery Replacement',
      description: 'Improve battery life with genuine iPad battery replacement.',
      price: 'From €99',
      features: ['Genuine battery cells', 'Extended battery life', 'Power optimization', '1-year warranty'],
      image: '🔋'
    },
    {
      title: 'iPad Software Issues',
      description: 'Resolve software problems, crashes, and performance issues.',
      price: 'From €49',
      features: ['iOS troubleshooting', 'Data recovery', 'Performance optimization', 'System restoration'],
      image: '⚙️'
    },
    {
      title: 'iPad Camera Repair',
      description: 'Fix camera issues on your iPad for better photo and video quality.',
      price: 'From €89',
      features: ['Front & rear camera repair', 'Focus mechanism fix', 'Flash restoration', 'Quality assurance'],
      image: '📷'
    }
  ]

  const supportedModels = [
    'iPad Pro 12.9" (6th gen)', 'iPad Pro 11" (4th gen)', 'iPad Air (5th gen)', 
    'iPad (10th gen)', 'iPad mini (6th gen)', 'iPad Pro 12.9" (5th gen)', 
    'iPad Pro 11" (3rd gen)', 'iPad Air (4th gen)', 'iPad (9th gen)',
    'iPad Pro 12.9" (4th gen)', 'iPad Pro 11" (2nd gen)', 'iPad Air (3rd gen)',
    'iPad (8th gen)', 'iPad mini (5th gen)', 'iPad Pro 12.9" (3rd gen)',
    'iPad Pro 11" (1st gen)', 'iPad (7th gen)', 'iPad Pro 10.5"',
    'iPad Pro 12.9" (2nd gen)', 'iPad (6th gen)', 'iPad Pro 9.7"'
  ]

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>iPad Repair Services</h1>
          <p>Ontdek hoe wij uw iPad-ervaring kunnen optimaliseren met hoogwaardige diensten en oplossingen op maat. Onze experts zorgen ervoor dat uw iPad weer perfect functioneert.</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>500+</strong>
              <span>iPad Repairs</span>
            </div>
            <div className="stat">
              <strong>Same Day</strong>
              <span>Service Available</span>
            </div>
            <div className="stat">
              <strong>90 Day</strong>
              <span>Warranty</span>
            </div>
          </div>
        </div>
      </div>

      <section className="services-grid-section">
        <div className="services-container">
          <h2>Our iPad Repair Services</h2>
          <div className="services-grid">
            {iPadServices.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.image}</div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-price">{service.price}</div>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <Link to="/contact" className="service-btn">Get Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="supported-models">
        <div className="services-container">
          <h2>Supported iPad Models</h2>
          <div className="models-grid">
            {supportedModels.map((model, index) => (
              <div key={index} className="model-item">{model}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="services-container">
          <h2>Why Choose Volt Repair Shop for iPad Repairs?</h2>
          <div className="benefits-grid">
            <div className="benefit">
              <h3>🔧 Specialized Tools</h3>
              <p>We use professional-grade tools specifically designed for iPad repairs.</p>
            </div>
            <div className="benefit">
              <h3>📱 All Models Supported</h3>
              <p>From the latest iPad Pro to classic iPad models, we repair them all.</p>
            </div>
            <div className="benefit">
              <h3>🎯 Precision Work</h3>
              <p>Our technicians perform meticulous repairs to ensure perfect functionality.</p>
            </div>
            <div className="benefit">
              <h3>🛡️ Data Protection</h3>
              <p>Your personal data and files are kept safe throughout the repair process.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="services-container">
          <h2>Ready to Repair Your iPad?</h2>
          <p>Get your iPad back to perfect working condition. Contact us for a free diagnostic and personalized quote.</p>
          <Link to="/contact" className="cta-button">Get Free Diagnostic</Link>
        </div>
      </section>
    </div>
  )
}

export default IpadServices
