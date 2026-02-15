import React from 'react'

const Gallery = () => {
    return (
        <section id="gallery" className="gallery-section">
            <div className="container">
                <h2 className="section-title">Gallery</h2>
                <div className="gallery-grid">
                    <div className="gallery-item item1"></div>
                    <div className="gallery-item item2"></div>
                    <div className="gallery-item item3"></div>
                    <div className="gallery-item item4"></div>
                </div>
            </div>
            <style jsx="true">{`
        .gallery-section {
          padding: 5rem 0;
          background-color: var(--secondary-color);
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, 200px);
          gap: 1rem;
        }
        .gallery-item {
          background-color: #334155; /* Placeholder color */
          border-radius: 0.5rem;
          background-size: cover;
          background-position: center;
          transition: opacity 0.3s ease;
        }
        .gallery-item:hover {
          opacity: 0.8;
          cursor: pointer;
        }
        .item1 {
          grid-column: 1 / 3;
          grid-row: 1 / 3;
          background-image: url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80');
        }
        .item2 {
          grid-column: 3 / 5;
          grid-row: 1 / 2;
          background-image: url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80');
        }
        .item3 {
          grid-column: 3 / 4;
          grid-row: 2 / 3;
          background-image: url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80');
        }
        .item4 {
          grid-column: 4 / 5;
          grid-row: 2 / 3;
          background-image: url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80');
        }
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
          }
          .item1, .item2, .item3, .item4 {
            grid-column: auto;
            grid-row: auto;
            height: 250px;
          }
        }
      `}</style>
        </section>
    )
}

export default Gallery
