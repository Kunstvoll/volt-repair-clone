import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const IphoneServices = () => {
  const iPhoneServices = [
    {
      title: 'iPhone Screen Repair',
      description: 'Professional screen replacement for all iPhone models with original quality parts.',
      price: 'From €89',
      features: ['Original LCD/OLED displays', 'Touch functionality restored', '90-day warranty', 'Same-day repair'],
      image: '📱'
    },
    {
      title: 'iPhone Battery Replacement',
      description: 'Replace worn-out iPhone batteries to restore full battery life and performance.',
      price: 'From €59',
      features: ['Genuine battery cells', 'Battery health optimization', 'Quick 30-minute service', '1-year warranty'],
      image: '🔋'
    },
    {
      title: 'iPhone Water Damage Repair',
      description: 'Expert water damage repair using specialized drying and restoration techniques.',
      price: 'From €129',
      features: ['Ultrasonic cleaning', 'Component-level repair', 'Data recovery attempt', 'No-fix, no-fee policy'],
      image: '💧'
    },
    {
      title: 'iPhone Camera Repair',
      description: 'Fix blurry photos, camera crashes, and lens issues on your iPhone.',
      price: 'From €79',
      features: ['Front & rear camera repair', 'Flash replacement', 'Focus mechanism fix', 'Quality testing'],
      image: '📷'
    },
    {
      title: 'iPhone Charging Port Repair',
      description: 'Repair or replace faulty Lightning charging ports and connectors.',
      price: 'From €69',
      features: ['Lightning port replacement', 'Charging flex cable repair', 'Connectivity restoration', 'Quality parts only'],
      image: '🔌'
    },
    {
      title: 'iPhone Speaker & Microphone',
      description: 'Restore clear audio with speaker and microphone repair services.',
      price: 'From €49',
      features: ['Earpiece speaker repair', 'Loudspeaker replacement', 'Microphone restoration', 'Audio quality testing'],
      image: '🔊'
    }
  ]

  const supportedModels = [
    'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15', 'iPhone 14 Pro Max',
    'iPhone 14 Pro', 'iPhone 14', 'iPhone 13 Pro Max', 'iPhone 13 Pro',
    'iPhone 13', 'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12',
    'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11', 'iPhone XS Max',
    'iPhone XS', 'iPhone XR', 'iPhone X', 'iPhone 8 Plus', 'iPhone 8',
    'iPhone 7 Plus', 'iPhone 7', 'iPhone 6s Plus', 'iPhone 6s'
  ]

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>iPhone Repair Services</h1>
          <p>De specialist in iPhone-reparaties! Wij begrijpen als geen ander hoe belangrijk uw iPhone is in uw dagelijks leven en streven ernaar om uw kostbare apparaat snel en efficiënt te herstellen.</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>1000+</strong>
              <span>Repaired iPhones</span>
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
          <h2>Our iPhone Repair Services</h2>
          <div className="services-grid">
            {iPhoneServices.map((service, index) => (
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
          <h2>Supported iPhone Models</h2>
          <div className="models-grid">
            {supportedModels.map((model, index) => (
              <div key={index} className="model-item">{model}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="services-container">
          <h2>Why Choose Volt Repair Shop for iPhone Repairs?</h2>
          <div className="benefits-grid">
            <div className="benefit">
              <h3>🛠️ Expert Technicians</h3>
              <p>Our certified technicians have years of experience repairing iPhones of all models.</p>
            </div>
            <div className="benefit">
              <h3>⚡ Fast Turnaround</h3>
              <p>Most iPhone repairs are completed within 1-2 hours, with same-day service available.</p>
            </div>
            <div className="benefit">
              <h3>🎯 Quality Parts</h3>
              <p>We use only high-quality replacement parts that meet or exceed original specifications.</p>
            </div>
            <div className="benefit">
              <h3>🛡️ Warranty Included</h3>
              <p>All iPhone repairs come with a comprehensive 90-day warranty for your peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="services-container">
          <h2>Ready to Fix Your iPhone?</h2>
          <p>Contact us today for a free diagnostic and quote. We'll have your iPhone working like new in no time!</p>
          <Link to="/contact" className="cta-button">Get Free Quote</Link>
        </div>
      </section>
    </div>
  )
}

export default IphoneServices
