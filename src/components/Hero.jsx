import React, { useEffect, useState } from 'react'

const Hero = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="hero">
      <div
        className="hero-background"
        style={{ transform: `translateY(${offset * 0.5}px)` }}
      ></div>
      <div className="overlay"></div>

      <div className="hero-content fade-in-up">
        <span className="hero-badge">Ramnagar's Premier Study Space</span>
        <h1 className="hero-title">
          Your Sanctuary for <span className="highlight">Success</span>
        </h1>
        <p className="hero-subtitle">
          Silence, comfort, and focus. Experience the perfect environment to achieve your academic and career goals at Infinity Library.
        </p>
        <div className="hero-buttons">
          <a href="#pricing" className="btn btn-primary">
            Book Your Spot
          </a>
          <a href="#amenities" className="btn btn-outline">
            Explore Amenities
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-val">24/7</span>
            <span className="stat-label">Access</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-val">Fast</span>
            <span className="stat-label">WiFi</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-val">AC</span>
            <span className="stat-label">Comfort</span>
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .hero {
          height: 90vh; /* Better than 100vh for mobile */
          min-height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          overflow: hidden;
          padding: 0 1.5rem;
          color: white;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 120%; /* Taller for parallax */
          background-image: url('https://images.unsplash.com/photo-1507842217121-9d581c2b6385?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
          background-size: cover;
          background-position: center;
          z-index: -2;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(127, 29, 29, 0.9), rgba(15, 23, 42, 0.85));
          z-index: -1;
        }

        .hero-content {
          max-width: 900px;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-badge {
          display: inline-block;
          background-color: rgba(251, 191, 36, 0.2);
          color: #fbbf24;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
           border: 1px solid rgba(251, 191, 36, 0.4);
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 2rem;
          backdrop-filter: blur(5px);
        }

        .hero-title {
          font-size: 4.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.1;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .highlight {
          color: var(--gold-accent, #fbbf24);
          position: relative;
          display: inline-block;
        }
        
        /* Underline effect for highlight */
        .highlight::after {
          content: '';
          position: absolute;
          bottom: 10px;
          left: 0;
          width: 100%;
          height: 15px;
          background-color: rgba(251, 191, 36, 0.3);
          z-index: -1;
          transform: rotate(-2deg);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: #cbd5e1;
          margin-bottom: 3rem;
          line-height: 1.6;
          max-width: 600px;
        }

        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .btn-outline {
          background-color: transparent;
          border: 2px solid rgba(255,255,255,0.3);
          color: white;
          padding: 0.85rem 2rem;
          border-radius: 0.3rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
        }

        .btn-outline:hover {
          background-color: white;
          color: var(--accent-color);
          border-color: white;
        }
        
        .hero-stats {
          display: flex;
          align-items: center;
          gap: 2rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 1.5rem 3rem;
          border-radius: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
        }
        
        .stat {
          text-align: center;
        }
        
        .stat-val {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
        }
        
        .stat-label {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.7);
          text-transform: uppercase;
        }
        
        .stat-divider {
          width: 1px;
          height: 40px;
          background-color: rgba(255,255,255,0.2);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }
          .btn {
            width: 100%;
            text-align: center;
          }
          .hero-stats {
            display: none; /* Hide stats on very small screens to save space */
          }
        }
      `}</style>
    </section>
  )
}

export default Hero
