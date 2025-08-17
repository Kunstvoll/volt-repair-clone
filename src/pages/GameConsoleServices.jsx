import React from 'react'
import { Link } from 'react-router-dom'
import '../components/Services.css'

const GameConsoleServices = () => {
  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1>Game Console Repair Services</h1>
          <p>Professional repair services for PlayStation, Xbox, Nintendo Switch, and other gaming consoles.</p>
        </div>
      </div>

      <section className="services-grid-section">
        <div className="services-container">
          <h2>Console Repair Services</h2>
          <p>We repair all major gaming consoles with expert service and genuine parts.</p>
          <Link to="/contact" className="cta-button">Get Quote</Link>
        </div>
      </section>
    </div>
  )
}

export default GameConsoleServices
