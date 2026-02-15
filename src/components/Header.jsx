import React, { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <h1>Infinity<span className="accent">Library</span></h1>
        </div>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hamburger" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>

      <style jsx="true">{`
        .header {
          background-color: var(--primary-color);
          padding: 1rem 0;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo h1 {
          font-size: 1.8rem;
          margin: 0;
          font-weight: 800;
          letter-spacing: -1px;
          color: var(--accent-color);
        }

        .accent {
          color: var(--accent-color);
        }

        .nav ul {
          display: flex;
          gap: 2rem;
        }

        .nav a {
          font-weight: 500;
          font-size: 1rem;
        }

        .nav a:hover {
          color: var(--accent-color);
        }

        .hamburger {
          display: none;
          cursor: pointer;
        }

        .bar {
          display: block;
          width: 25px;
          height: 3px;
          margin: 5px auto;
          background-color: var(--text-light);
          transition: all 0.3s ease-in-out;
        }

        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }

          .nav {
            position: fixed;
            left: -100%;
            top: 70px;
            gap: 0;
            flex-direction: column;
            background-color: var(--primary-color);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            padding: 2rem 0;
            box-shadow: 0 10px 10px rgba(0,0,0,0.1);
          }

          .nav.open {
            left: 0;
          }

          .nav ul {
            flex-direction: column;
            gap: 1.5rem;
          }
        }
      `}</style>
    </header>
  )
}

export default Header
