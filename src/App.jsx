import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import './index.css'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.1 })

    const hiddenElements = document.querySelectorAll('.fade-in-up')
    hiddenElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Header />
      <Hero />
      <div className="fade-in-up"><About /></div>
      <div className="fade-in-up"><Amenities /></div>
      <div className="fade-in-up"><Gallery /></div>
      <div className="fade-in-up"><Pricing /></div>
      <div className="fade-in-up"><Testimonials /></div>
      <Contact />
    </div>
  )
}

export default App
