import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const TabletServices = () => {
  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>Tablet Repair Services</h1>
          <p>Professional tablet repair services for iPad, Samsung Galaxy Tab, Microsoft Surface, and other tablet brands.</p>
        </div>
      </div>

      <section className="services-grid-section">
        <div className="services-container">
          <h2>Tablet Repair Services</h2>
          <p>We repair all major tablet brands with professional service and warranty.</p>
          <Link to="/contact" className="cta-button">Get Quote</Link>
        </div>
      </section>
    </div>
  )
}

export default TabletServices
