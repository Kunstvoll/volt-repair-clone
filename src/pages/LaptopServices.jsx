import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const LaptopServices = () => {
  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>Laptop & PC Repair Services</h1>
          <p>Expert repair services for all laptop brands including Dell, HP, Lenovo, ASUS, Acer, and custom PC builds.</p>
        </div>
      </div>

      <section className="services-grid-section">
        <div className="services-container">
          <h2>Laptop & PC Repair Services</h2>
          <p>We provide comprehensive repair services for all laptop and PC brands.</p>
          <Link to="/contact" className="cta-button">Get Quote</Link>
        </div>
      </section>
    </div>
  )
}

export default LaptopServices
