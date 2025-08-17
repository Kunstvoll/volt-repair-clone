import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const SmartphoneServices = () => {
  const smartphoneServices = [
    {
      title: 'Android Screen Repair',
      description: 'Professional screen replacement for Samsung, Google, OnePlus, and other Android devices.',
      price: 'From €79',
      features: ['All Android brands', 'OLED & LCD screens', 'Touch functionality', '90-day warranty'],
      image: '📱'
    },
    {
      title: 'Battery Replacement',
      description: 'Restore battery life with high-quality replacement batteries.',
      price: 'From €49',
      features: ['Extended battery life', 'Fast charging support', 'Quality cells', '1-year warranty'],
      image: '🔋'
    },
    {
      title: 'Water Damage Repair',
      description: 'Professional water damage restoration for all smartphone brands.',
      price: 'From €99',
      features: ['Ultrasonic cleaning', 'Component restoration', 'Data recovery', 'No-fix, no-fee'],
      image: '💧'
    }
  ]

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>Smartphone Repair Services</h1>
          <p>Expert repair services for all smartphone brands including Samsung, Google Pixel, OnePlus, Xiaomi, and more.</p>
        </div>
      </div>

      <section className="services-grid-section">
        <div className="services-container">
          <h2>Our Smartphone Repair Services</h2>
          <div className="services-grid">
            {smartphoneServices.map((service, index) => (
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
    </div>
  )
}

export default SmartphoneServices
