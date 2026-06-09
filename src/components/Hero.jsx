import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <header className="hero-container">
      <div
        className="hero-content"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 1s ease, transform 1s ease'
        }}
      >
        <span className="hero-tag">Fresh Baked Every Morning</span>
        <h1>Artisan Bread <br /> Made with Love</h1>
        <p>Handcrafted sourdoughs, buttery croissants, and world-famous babka — baked fresh daily in the heart of New York City.</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
            Shop Now
          </button>
          <button className="btn-outline" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
            Our Story
          </button>
        </div>
      </div>
    </header>
  );
}
