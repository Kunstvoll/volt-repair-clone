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
              src="/logo.svg" 
              alt="Volt Repair Shop"
              className="logo-img"
            />
            <span className="logo-text">Volt Repair Shop</span>
          </Link>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <div className="nav-item dropdown">
            <Link to="/iphone" className="nav-link">iPhone</Link>
            <div className="dropdown-content">
              <Link to="/iphone">iPhone X</Link>
              <Link to="/iphone">iPhone Repair</Link>
            </div>
          </div>
          
          <div className="nav-item">
            <Link to="/ipad" className="nav-link">iPad</Link>
          </div>
          
          <div className="nav-item">
            <Link to="/macbook" className="nav-link">MacBook</Link>
          </div>
          
          <div className="nav-item dropdown">
            <Link to="/smartphone" className="nav-link">SmartPhone</Link>
            <div className="dropdown-content">
              <Link to="/iphone">iPhone</Link>
              <Link to="/smartphone">Samsung</Link>
              <Link to="/smartphone">Google</Link>
            </div>
          </div>
          
          <div className="nav-item">
            <Link to="/tablet" className="nav-link">Tablet</Link>
          </div>
          
          <div className="nav-item">
            <Link to="/laptop" className="nav-link">Laptop</Link>
          </div>
          
          <div className="nav-item dropdown">
            <Link to="/game-console" className="nav-link">Game Console</Link>
            <div className="dropdown-content">
              <Link to="/game-console">All Consoles</Link>
            </div>
          </div>
        </nav>
        
        <div className="header-actions">
          <Link to="/contact" className="contact-btn">Contact</Link>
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
