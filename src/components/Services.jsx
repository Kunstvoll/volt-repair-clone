import React from 'react'
import { Link } from 'react-router-dom'
import './Services.css'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'iPhone Repair',
      description: 'Expert iPhone repairs with genuine parts and fast turnaround',
      icon: '📱',
      color: '#007AFF',
      features: ['Screen Replacement', 'Battery Service', 'Water Damage', 'Camera Fix']
    },
    {
      id: 2,
      title: 'iPad Repair',
      description: 'Professional iPad services for all models and generations',
      icon: '📟',
      color: '#5856D6',
      features: ['Display Repair', 'Charging Issues', 'Home Button', 'Software']
    },
    {
      id: 3,
      title: 'MacBook Repair',
      description: 'Complete MacBook solutions from hardware to software',
      icon: '💻',
      color: '#FF9500',
      features: ['Keyboard Issues', 'Screen Problems', 'Logic Board', 'Data Recovery']
    },
    {
      id: 4,
      title: 'Smartphone Repair',
      description: 'All Android brands including Samsung, Google, and more',
      icon: '📲',
      color: '#34C759',
      features: ['Multi-Brand Support', 'Quick Service', 'Quality Parts', 'Data Safety']
    },
    {
      id: 5,
      title: 'Tablet Repair',
      description: 'Comprehensive tablet repair for all major manufacturers',
      icon: '📊',
      color: '#FF3B30',
      features: ['Touch Screen', 'Battery Issues', 'Port Problems', 'System Fix']
    },
    {
      id: 6,
      title: 'Game Console Repair',
      description: 'PlayStation, Xbox, and Nintendo Switch specialists',
      icon: '🎮',
      color: '#AF52DE',
      features: ['Controller Repair', 'System Issues', 'HDMI Problems', 'Cooling']
    }
  ]

  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="services-header">
          <div className="section-badge">Our Services</div>
          <h2>What We Fix</h2>
          <p>Professional repair services for all your digital devices</p>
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
              <div key={service.id} className="service-card" style={{'--accent-color': service.color}}>
                <div className="service-header">
                  <div className="service-icon">{service.icon}</div>
                  <div className="service-badge">Popular</div>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-features">
                  {service.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="feature-tag">{feature}</div>
                  ))}
                </div>
                <Link to={getServiceLink(service.title)} className="service-btn">
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>
        
        <div className="services-cta">
          <div className="cta-content">
            <h3>Need a Custom Repair?</h3>
            <p>Don't see your device listed? Contact us for a personalized solution</p>
            <Link to="/contact" className="btn btn-outline">Get Custom Quote</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
