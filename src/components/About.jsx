import React from 'react'

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Us</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              <span className="highlight-text">Infinity Library & Self Study Lounge</span> is dedicated to providing students and professionals with a focused, comfortable, and resource-rich environment.
              Located in the heart of Ramnagar, we understand the importance of a distraction-free zone for achieving your academic and career goals.
            </p>
            <p>
              Whether you are preparing for competitive exams like UPSC, NEET, JEE, or working on a personal project, our facility offers the perfect blend of silence and motivation.
            </p>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Access</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Focus</span>
              </div>
            </div>
          </div>
          <div className="about-image-container">
            <div className="img-placeholder">Library Interior View</div>
            <div className="decorative-box"></div>
          </div>
        </div>
      </div>
      <style jsx="true">{`
        .about-section {
          padding: 8rem 0;
          background-color: var(--secondary-color);
          position: relative;
        }
        .about-content {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 5rem;
          align-items: center;
        }
        .about-text p {
          margin-bottom: 2rem;
          font-size: 1.15rem;
          color: var(--text-gray);
          line-height: 1.8;
        }
        .highlight-text {
          color: var(--accent-color);
          font-weight: 700;
        }
        .stats-grid {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
          border-top: 1px solid #e2e8f0;
          padding-top: 2rem;
        }
        .stat-number {
          display: block;
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--accent-color);
          line-height: 1;
          margin-bottom: 0.5rem;
        }
        .stat-label {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-gray);
          font-weight: 600;
        }
        
        .about-image-container {
          position: relative;
        }
        .img-placeholder {
          width: 100%;
          height: 400px;
          background: linear-gradient(135deg, #1e293b, #0f172a);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          color: rgba(255,255,255,0.5);
          position: relative;
          z-index: 2;
          box-shadow: var(--shadow-xl);
        }
        .decorative-box {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px solid var(--accent-color);
          top: 20px;
          right: -20px;
          z-index: 1;
        }

        @media (max-width: 900px) {
          .about-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .stats-grid {
            justify-content: space-around;
          }
          .decorative-box {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}

export default About
