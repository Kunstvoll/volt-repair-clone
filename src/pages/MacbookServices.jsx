import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const MacbookServices = () => {
  const macbookServices = [
    {
      title: 'MacBook Screen Replacement',
      description: 'Replace cracked or damaged MacBook screens with high-quality LCD panels.',
      price: 'From €299',
      features: ['Retina display replacement', 'Anti-glare coating', '90-day warranty', 'Color calibration'],
      image: '💻'
    },
    {
      title: 'MacBook Keyboard Repair',
      description: 'Fix sticky keys, damaged keyboards, and butterfly mechanism issues.',
      price: 'From €199',
      features: ['Individual key replacement', 'Full keyboard replacement', 'Butterfly mechanism fix', 'Backlight repair'],
      image: '⌨️'
    },
    {
      title: 'MacBook Logic Board Repair',
      description: 'Advanced motherboard repair and component-level diagnostics.',
      price: 'From €399',
      features: ['Component-level repair', 'Water damage restoration', 'Chip replacement', 'Power issues fix'],
      image: '🔧'
    },
    {
      title: 'MacBook Battery Replacement',
      description: 'Restore battery life with genuine MacBook battery replacement.',
      price: 'From €179',
      features: ['Genuine Apple batteries', 'Battery calibration', 'Extended life cycles', '1-year warranty'],
      image: '🔋'
    },
    {
      title: 'MacBook Data Recovery',
      description: 'Recover important data from damaged or corrupted MacBook drives.',
      price: 'From €149',
      features: ['SSD/HDD recovery', 'File system repair', 'Photo & document recovery', 'Secure data handling'],
      image: '💾'
    },
    {
      title: 'MacBook Cleaning & Maintenance',
      description: 'Professional cleaning and performance optimization services.',
      price: 'From €89',
      features: ['Internal cleaning', 'Thermal paste replacement', 'Performance optimization', 'System diagnostics'],
      image: '🧹'
    }
  ]

  const supportedModels = [
    'MacBook Air M2 (2022)', 'MacBook Pro 14" M2 (2023)', 'MacBook Pro 16" M2 (2023)',
    'MacBook Air M1 (2020)', 'MacBook Pro 13" M1 (2020)', 'MacBook Pro 14" M1 (2021)',
    'MacBook Pro 16" M1 (2021)', 'MacBook Pro 13" (2020)', 'MacBook Air (2020)',
    'MacBook Pro 16" (2019)', 'MacBook Pro 13" (2019)', 'MacBook Air (2019)',
    'MacBook Pro 15" (2018)', 'MacBook Pro 13" (2018)', 'MacBook (2017)',
    'MacBook Pro 15" (2017)', 'MacBook Pro 13" (2017)', 'MacBook Air (2017)'
  ]

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>MacBook Repair Services</h1>
          <p>Professional MacBook repair services for all models. Our certified technicians specialize in Apple hardware and provide expert repairs with genuine parts.</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>300+</strong>
              <span>MacBooks Repaired</span>
            </div>
            <div className="stat">
              <strong>Expert</strong>
              <span>Apple Technicians</span>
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
          <h2>Our MacBook Repair Services</h2>
          <div className="services-grid">
            {macbookServices.map((service, index) => (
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
          <h2>Supported MacBook Models</h2>
          <div className="models-grid">
            {supportedModels.map((model, index) => (
              <div key={index} className="model-item">{model}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="services-container">
          <h2>Ready to Fix Your MacBook?</h2>
          <p>Get your MacBook running like new with our professional repair services.</p>
          <Link to="/contact" className="cta-button">Get Free Quote</Link>
        </div>
      </section>
    </div>
  )
}

export default MacbookServices
