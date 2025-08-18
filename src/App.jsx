import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import IphoneServices from './pages/IphoneServices'
import IpadServices from './pages/IpadServices'
import MacbookServices from './pages/MacbookServices'
import SmartphoneServices from './pages/SmartphoneServices'
import TabletServices from './pages/TabletServices'
import LaptopServices from './pages/LaptopServices'
import GameConsoleServices from './pages/GameConsoleServices'
import './App.css'

// Home page component
const HomePage = () => (
  <main>
    <Hero />
    <Services />
    <About />
    <Contact />
  </main>
)

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/volt-repair-clone" element={<Navigate to="/" replace />} />
          <Route path="/volt-repair-clone/" element={<Navigate to="/" replace />} />
          <Route path="/iphone" element={<IphoneServices />} />
          <Route path="/ipad" element={<IpadServices />} />
          <Route path="/macbook" element={<MacbookServices />} />
          <Route path="/smartphone" element={<SmartphoneServices />} />
          <Route path="/tablet" element={<TabletServices />} />
          <Route path="/laptop" element={<LaptopServices />} />
          <Route path="/game-console" element={<GameConsoleServices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
