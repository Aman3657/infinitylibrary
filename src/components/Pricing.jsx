import React from 'react'

const features = [
  'High-Speed WiFi',
  'Air Conditioning',
  'RO Water',
  'Power Backup',
  'Locker Access (Optional)',
]

const plans = [
  {
    name: 'Monthly Plan',
    price: '₹600',
    duration: '/ month',
    desc: 'Standard monthly subscription.',
    highlight: false,
  },
  {
    name: 'Quarterly (Full Time)',
    price: '₹1800',
    duration: '/ 3 months',
    desc: 'Commit to your success and save more.',
    highlight: true,
  },
]

const Pricing = () => {
  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <h2 className="section-title">Membership Plans</h2>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}>
              {plan.highlight && <div className="badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price">
                <span className="amount">{plan.price}</span>
                <span className="duration">{plan.duration}</span>
              </div>
              <p className="desc">{plan.desc}</p>
              <ul className="features">
                {features.map((feature, i) => (
                  <li key={i}>✓ {feature}</li>
                ))}
              </ul>
              <button className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
      <style jsx="true">{`
        .pricing-section {
          padding: 5rem 0;
          background-color: var(--primary-color);
        }
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          align-items: center;
        }
        .pricing-card {
          background-color: #ffffff;
          padding: 2.5rem;
          border-radius: 1rem;
          text-align: center;
          position: relative;
          border: 1px solid #e2e8f0;
          transition: 0.3s;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }
        .pricing-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          border-color: var(--highlight-color);
        }
        .pricing-card.highlight {
          border: 2px solid var(--accent-color);
          padding: 3rem 2.5rem; /* Slightly larger */
          transform: scale(1.05);
          box-shadow: 0 20px 25px -5px rgba(127, 29, 29, 0.15);
        }
        .pricing-card.highlight:hover {
           transform: scale(1.05) translateY(-8px);
        }
        .badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background-color: var(--accent-color);
          color: #fff;
          padding: 0.25rem 1rem;
          border-radius: 1rem;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
        }
        .price {
          margin: 1.5rem 0;
        }
        .amount {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-light); /* Dark Slate */
        }
        .duration {
          color: var(--text-gray);
          font-size: 1rem;
        }
        .desc {
          margin-bottom: 2rem;
          color: var(--text-gray);
        }
        .features {
          text-align: left;
          margin-bottom: 2rem;
          margin-left: 1rem;
        }
        .features li {
          margin-bottom: 0.5rem;
          color: var(--text-light);
        }
        .btn-outline {
          background-color: transparent;
          border: 2px solid var(--accent-color);
          color: var(--accent-color);
        }
        .btn-outline:hover {
          background-color: var(--accent-color);
          color: #fff;
        }
      `}</style>
    </section>
  )
}

export default Pricing
