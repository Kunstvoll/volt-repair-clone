import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Volt Repair Shop</h3>
              <p>Your trusted device repair specialist in Belgium</p>
            </div>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/iphone">iPhone Repair</Link></li>
              <li><Link to="/ipad">iPad Repair</Link></li>
              <li><Link to="/macbook">MacBook Repair</Link></li>
              <li><Link to="/smartphone">Smartphone Repair</Link></li>
              <li><Link to="/tablet">Tablet Repair</Link></li>
              <li><Link to="/game-console">Game Console Repair</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/#about">About Us</Link></li>
              <li><Link to="/#services">Our Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/#warranty">Warranty</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-details">
              <p>📍 Brussels, Belgium</p>
              <p>📞 +32 XXX XX XX XX</p>
              <p>✉️ info@voltrepair.be</p>
              <p>🕒 Mon-Fri: 9AM-6PM</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Volt Repair Shop. All rights reserved.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
