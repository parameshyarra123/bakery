import React from 'react';
import ScrollReveal from './ScrollReveal';

const GALLERY_IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&auto=format&fit=crop&q=80", alt: "Fresh sourdough loaf" },
  { id: 2, src: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=600&auto=format&fit=crop&q=80", alt: "Croissants on tray" },
  { id: 3, src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80", alt: "Chocolate babka" },
  { id: 4, src: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80", alt: "Pastries display" },
  { id: 5, src: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&auto=format&fit=crop&q=80", alt: "Bread loaves" },
  { id: 6, src: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&auto=format&fit=crop&q=80", alt: "Baker at work" },
];

export default function Gallery() {
  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">

        <ScrollReveal>
          <div className="section-header">
            <h2>From Our Kitchen</h2>
            <p>A glimpse into what we bake fresh every single day.</p>
          </div>
        </ScrollReveal>

        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img, index) => (
            <ScrollReveal key={img.id} delayClass={`delay-${(index % 3) + 1}`}>
              <div className="gallery-item">
                <img src={img.src} alt={img.alt} />
                <div className="gallery-overlay">
                  <span>{img.alt}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
