import React from 'react';
import ScrollReveal from './ScrollReveal';

export default function AboutUs() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-image-block">
          <img
            src="https://images.unsplash.com/photo-1507914372368-b2b085b925a1?w=800&auto=format&fit=crop&q=80"
            alt="Baker kneading dough"
          />
          <div className="about-image-badge">
            <span className="badge-number">13+</span>
            <span className="badge-text">Years of Baking</span>
          </div>
        </div>

        <div className="about-text-block">
          <ScrollReveal>
            <span className="accent-label">Our Story</span>
            <h2>Born in NYC, <br />Baked with Heart</h2>
            <p>
              Breads Bakery was founded in 2013 by Israeli-born baker Uri Scheft.
              Inspired by the bakeries of Tel Aviv and Copenhagen, Uri brought
              the tradition of honest, slow-fermented baking to Manhattan.
            </p>
            <p>
              Every morning our team starts at 3 AM — shaping loaves, laminating
              croissants, and swirling the chocolate babka that put us on the map.
              No preservatives. No shortcuts. Just flour, water, salt, and time.
            </p>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">4</span>
                <span className="stat-label">NYC Locations</span>
              </div>
              <div className="stat">
                <span className="stat-number">40+</span>
                <span className="stat-label">Fresh Items Daily</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Organic Grains</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
