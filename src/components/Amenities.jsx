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
                            <div className="icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            <style jsx="true">{`
        .amenities-section {
          padding: 5rem 0;
          background-color: var(--primary-color);
        }
        .amenities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .amenity-card {
          background-color: var(--secondary-color);
          padding: 2rem;
          border-radius: 1rem;
          text-align: center;
          transition: transform 0.3s ease;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .amenity-card:hover {
          transform: translateY(-5px);
          border-color: var(--highlight-color);
        }
        .icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .amenity-card h3 {
          margin-bottom: 0.5rem;
          color: var(--text-light);
        }
        .amenity-card p {
          color: var(--text-gray);
          font-size: 0.9rem;
        }
      `}</style>
        </section>
    )
}

export default Amenities
