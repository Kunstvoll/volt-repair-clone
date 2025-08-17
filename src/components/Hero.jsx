import React from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Professional Device Repair Services
          </h1>
          <p className="hero-subtitle">
            Expert repair solutions for iPhones, iPads, MacBooks, Smartphones, Tablets, Laptops, and Game Consoles. 
            Fast, reliable, and affordable repairs with warranty.
          </p>
          <div className="hero-actions">
            <Link to="/#services" className="btn btn-primary">Our Services</Link>
            <Link to="/contact" className="btn btn-secondary">Get Quote</Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="device-showcase">
            <div className="device-item">📱</div>
            <div className="device-item">💻</div>
            <div className="device-item">🎮</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
