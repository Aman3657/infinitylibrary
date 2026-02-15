import React from 'react'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Your Sanctuary for <span className="highlight">Success</span>
        </h1>
        <p className="hero-subtitle">
          Experience the perfect environment for focused study and productivity at Infinity Library & Self Study Lounge.
        </p>
        <a href="#pricing" className="btn btn-primary">
          Book Your Spot
        </a>
      </div>

      {/* Decorative background elements or image can go here */}
      <div className="hero-background"></div>

      <style jsx="true">{`
        .hero {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          background: linear-gradient(rgba(127, 29, 29, 0.9), rgba(15, 23, 42, 0.9)), 
                      url('https://images.unsplash.com/photo-1507842217121-9d581c2b6385?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80'); /* Fallback image */
          background-size: cover;
          background-position: center;
          padding: 0 1rem;
          color: white; /* Ensure text is white on dark overlay */
        }

        .hero-content {
          max-width: 800px;
          z-index: 1;
        }

        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.1;
          font-weight: 800;
        }

        .highlight {
          color: #fbbf24; /* Gold accent for contrast on red */
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: #cbd5e1;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero
