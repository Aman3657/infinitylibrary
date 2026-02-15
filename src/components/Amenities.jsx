import React from 'react'

const amenitiesList = [
  { icon: '📶', title: 'High-Speed WiFi', desc: 'Seamless connectivity for all your research needs.' },
  { icon: '❄️', title: 'Air Conditioned', desc: 'Climate controlled environment for year-round comfort.' },
  { icon: '🪑', title: 'Ergonomic Seating', desc: 'Premium chairs designed for long study sessions.' },
  { icon: '💧', title: 'RO Water', desc: 'Clean and safe drinking water available 24/7.' },
  { icon: '🔋', title: 'Power Backup', desc: 'Uninterrupted power supply for continuous study.' },
  { icon: '📚', title: 'Personal Lockers', desc: 'Secure storage for your books and belongings.' },
]

const Amenities = () => {
  return (
    <section id="amenities" className="amenities-section">
      <div className="container">
        <h2 className="section-title">Our Amenities</h2>
        <div className="amenities-grid">
          {amenitiesList.map((item, index) => (
            <div key={index} className="amenity-card">
              <div className="icon-wrapper">
                <div className="icon">{item.icon}</div>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style jsx="true">{`
        .amenities-section {
          padding: 8rem 0;
          background-color: var(--primary-color);
        }
        .amenities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
        }
        .amenity-card {
          background-color: #ffffff;
          padding: 3rem 2rem;
          border-radius: 0.5rem;
          text-align: center;
          transition: all 0.4s ease;
          border: 1px solid #f1f5f9;
          box-shadow: var(--shadow-sm);
          position: relative;
          overflow: hidden;
        }
        .amenity-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background-color: var(--accent-color);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }
        .amenity-card:hover::before {
          transform: scaleX(1);
        }
        .amenity-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-lg);
          border-color: transparent;
        }
        .icon-wrapper {
          width: 80px;
          height: 80px;
          background-color: var(--secondary-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          transition: background-color 0.3s ease;
        }
        .amenity-card:hover .icon-wrapper {
          background-color: #fef2f2; /* Light red tint */
        }
        .icon {
          font-size: 2.5rem;
        }
        .amenity-card h3 {
          margin-bottom: 1rem;
          color: var(--text-light);
          font-size: 1.25rem;
        }
        .amenity-card p {
          color: var(--text-gray);
          font-size: 1rem;
          line-height: 1.6;
        }
      `}</style>
    </section>
  )
}

export default Amenities
