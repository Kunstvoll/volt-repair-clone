import React from 'react'
import { Link } from 'react-router-dom'
import './Services.css'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'iPhone Repair',
      description: 'Screen replacement, battery replacement, water damage repair, and more',
      icon: '📱',
      features: ['Screen Repair', 'Battery Replacement', 'Water Damage', 'Camera Issues']
    },
    {
      id: 2,
      title: 'iPad Repair',
      description: 'Professional iPad repair services for all models',
      icon: '📟',
      features: ['Screen Replacement', 'Charging Port', 'Home Button', 'Software Issues']
    },
    {
      id: 3,
      title: 'MacBook Repair',
      description: 'Complete MacBook repair and maintenance services',
      icon: '💻',
      features: ['Keyboard Repair', 'Screen Issues', 'Logic Board', 'Data Recovery']
    },
    {
      id: 4,
      title: 'Smartphone Repair',
      description: 'Repair services for Samsung, Google, and other Android devices',
      icon: '📲',
      features: ['All Brands', 'Fast Service', 'Quality Parts', 'Data Protection']
    },
    {
      id: 5,
      title: 'Tablet Repair',
      description: 'Professional tablet repair for all major brands',
      icon: '📊',
      features: ['Touch Screen', 'Battery Issues', 'Charging Port', 'Software Fix']
    },
    {
      id: 6,
      title: 'Game Console Repair',
      description: 'PlayStation, Xbox, Nintendo Switch repair services',
      icon: '🎮',
      features: ['Controller Fix', 'System Issues', 'HDMI Problems', 'Cooling System']
    }
  ]

  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="services-header">
          <h2>Our Repair Services</h2>
          <p>Professional device repair with quality guaranteed</p>
        </div>
        
        <div className="services-grid">
          {services.map(service => {
            const getServiceLink = (title) => {
              const titleLower = title.toLowerCase();
              if (titleLower.includes('iphone')) return '/iphone';
              if (titleLower.includes('ipad')) return '/ipad';
              if (titleLower.includes('macbook')) return '/macbook';
              if (titleLower.includes('smartphone')) return '/smartphone';
              if (titleLower.includes('tablet')) return '/tablet';
              if (titleLower.includes('game console')) return '/game-console';
              return '/contact';
            };
            
            return (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <Link to={getServiceLink(service.title)} className="service-btn">Learn More</Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
