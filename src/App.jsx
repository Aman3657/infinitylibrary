import { useState } from 'react'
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
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <Amenities />
      <Gallery />
      <Pricing />
      <Testimonials />
      <Contact />
    </div>
  )
}

export default App
