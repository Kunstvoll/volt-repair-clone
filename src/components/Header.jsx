import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img 
              src="/volt-repair-clone/logo.webp" 
              alt="Volt Repair Shop"
              className="logo-img"
            />
            <span className="logo-text">Volt Repair Shop</span>
          </Link>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <div className="nav-item dropdown">
            <Link to="/iphone" className="nav-link">
              <span>iPhone</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </Link>
            <div className="dropdown-content">
              <Link to="/iphone">Screen Repair</Link>
              <Link to="/iphone">Battery Service</Link>
              <Link to="/iphone">Water Damage</Link>
              <Link to="/iphone">All iPhone Models</Link>
            </div>
          </div>
          
          <div className="nav-item">
            <Link to="/ipad" className="nav-link">iPad</Link>
          </div>
          
          <div className="nav-item">
            <Link to="/macbook" className="nav-link">MacBook</Link>
          </div>
          
          <div className="nav-item dropdown">
            <Link to="/smartphone" className="nav-link">
              <span>Smartphones</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </Link>
            <div className="dropdown-content">
              <Link to="/smartphone">Samsung</Link>
              <Link to="/smartphone">Google</Link>
              <Link to="/smartphone">OnePlus</Link>
              <Link to="/smartphone">All Android</Link>
            </div>
          </div>
          
          <div className="nav-item">
            <Link to="/tablet" className="nav-link">Tablets</Link>
          </div>
          
          <div className="nav-item">
            <Link to="/laptop" className="nav-link">Laptops</Link>
          </div>
          
          <div className="nav-item dropdown">
            <Link to="/game-console" className="nav-link">
              <span>Gaming</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </Link>
            <div className="dropdown-content">
              <Link to="/game-console">PlayStation</Link>
              <Link to="/game-console">Xbox</Link>
              <Link to="/game-console">Nintendo</Link>
              <Link to="/game-console">Controllers</Link>
            </div>
          </div>
        </nav>
        
        <div className="header-actions">
          <Link to="/contact" className="contact-btn">
            <span>Get Quote</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
          </Link>
          <button className="menu-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
