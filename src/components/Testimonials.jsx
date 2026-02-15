import React from 'react'

const reviews = [
  {
    name: 'Sonu Kumar',
    rating: 5,
    text: 'A very positive and peaceful surrounding with good facilities. A home like comfortable atmosphere. Once you come here, you can never go elsewhere.',
    date: '3 months ago',
  },
  {
    name: 'Anjali Gupta',
    rating: 5,
    text: 'Best library in Ramnagar. The environment is very conducive to studying. Clean, silent and very supportive staff.',
    date: '1 month ago',
  },
  {
    name: 'Rahul Verma',
    rating: 5,
    text: 'Excellent place for self study. Air conditioned and high speed wifi. Highly recommended for students preparing for exams.',
    date: '2 months ago',
  },
]

const Testimonials = () => {
  return (
    <section id="reviews" className="testimonials-section">
      <div className="container">
        <h2 className="section-title">Word on the Street</h2>

        <div className="google-badge">
          <div className="g-icon">G</div>
          <div className="g-info">
            <span className="g-rating">4.9</span>
            <div className="stars">★★★★★</div>
            <span className="g-count">Based on 116+ reviews</span>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-header">
                <div className="avatar">{review.name.charAt(0)}</div>
                <div className="user-info">
                  <h4>{review.name}</h4>
                  <div className="stars">
                    {'★'.repeat(review.rating)}
                  </div>
                </div>
                <span className="g-logo">G</span>
              </div>
              <p className="review-text">"{review.text}"</p>
              <span className="review-date">{review.date}</span>
            </div>
          ))}
        </div>
      </div>
      <style jsx="true">{`
        .testimonials-section {
          padding: 5rem 0;
          background-color: var(--secondary-color);
        }
        .google-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          background-color: #fff;
          color: #333;
          padding: 1rem 2rem;
          border-radius: 50px;
          width: fit-content;
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          border: 1px solid #e2e8f0;
        }
        .g-icon {
          font-size: 2rem;
          font-weight: 700;
          color: #4285F4; /* Google Blue */
        }
        .g-rating {
          font-weight: 700;
          font-size: 1.2rem;
          color: #333;
        }
        .stars {
          color: #fbbf24; /* Gold */
          letter-spacing: 2px;
        }
        .g-count {
          font-size: 0.8rem;
          color: #555;
        }
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .review-card {
          background-color: #ffffff;
          padding: 2.5rem;
          border-radius: 1rem;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          position: relative;
          transition: transform 0.3s ease;
        }
        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          border-color: var(--highlight-color);
        }
        .review-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .avatar {
          width: 48px;
          height: 48px;
          background-color: var(--accent-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #fff;
          font-size: 1.2rem;
        }
        .user-info h4 {
          font-size: 1.1rem;
          margin-bottom: 0.2rem;
          color: var(--text-light);
        }
        .g-logo {
          margin-left: auto;
          color: #4285F4;
          font-weight: 700;
          font-size: 1.2rem;
        }
        .review-text {
          color: var(--text-gray);
          font-style: italic;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
        }
        .review-date {
          font-size: 0.85rem;
          color: #94a3b8;
          font-weight: 500;
        }
      `}</style>
    </section>
  )
}

export default Testimonials
