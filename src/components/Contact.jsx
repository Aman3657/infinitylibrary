import React from 'react'

const Contact = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="contact-info">
            <h2>Contact Us</h2>
            <p className="address">
              <strong>Infinity Library & Self Study Lounge</strong><br />
              Ramnagar, First Floor, Above Sharma Sweets<br />
              Near City Hospital<br />
              Ramnagar, Uttarakhand - 244715
            </p>
            <p className="phone">
              📞 +91 98765 43210
            </p>
            <p className="email">
              ✉️ contact@infinitylibrary.com
            </p>
          </div>

          <div className="map-container">
            {/* Embed Google Map Placeholder */}
            {/* In a real scenario, use actual Google Maps Embed API */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11198.24376378942!2d79.117!3d29.395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390a78788a8208f3%3A0xe67b840000000000!2sRamnagar%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: '0.5rem' }}
              allowFullScreen=""
              loading="lazy"
              title="Ramnagar Location"
            ></iframe>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Infinity Library. All rights reserved.</p>
        </div>
      </div>

      <style jsx="true">{`
        .footer {
          background-color: #450a0a; /* Deep Red (red-950) */
          padding: 5rem 0 2rem;
          color: #cbd5e1; /* Light Gray text */
        }
        .footer-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          margin-bottom: 4rem;
        }
        .contact-info h2 {
          color: #ffffff;
          margin-bottom: 1.5rem;
          font-size: 2rem;
        }
        .address, .phone, .email {
          margin-bottom: 1rem;
          line-height: 1.8;
          font-size: 1.1rem;
        }
        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 0.9rem;
        }
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  )
}

export default Contact
