import React from 'react'

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Us</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            Infinity Library & Self Study Lounge is dedicated to providing students and professionals with a focused, comfortable, and resource-rich environment.
                            Located in the heart of Ramnagar, we understand the importance of a distraction-free zone for achieving your academic and career goals.
                        </p>
                        <p>
                            Whether you are preparing for competitive exams like UPSC, NEET, JEE, or working on a personal project, our facility offers the perfect blend of silence and motivation.
                        </p>
                    </div>
                    <div className="about-image">
                        {/* Placeholder for library interior image */}
                        <div className="img-placeholder">Library Interior View</div>
                    </div>
                </div>
            </div>
            <style jsx="true">{`
        .about-section {
          padding: 5rem 0;
          background-color: var(--secondary-color);
        }
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }
        .about-text p {
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          color: var(--text-gray);
        }
        .img-placeholder {
          width: 100%;
          height: 300px;
          background-color: #334155;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 1rem;
          color: var(--text-gray);
        }
        @media (max-width: 768px) {
          .about-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    )
}

export default About
