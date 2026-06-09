import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-col">
          <h4 className="footer-logo">BREADS BAKERY</h4>
          <p className="footer-tagline">
            Bringing the authentic taste of old-world artisan baking to the streets of New York City.
          </p>
          <div className="footer-social">
            <a href="#instagram" aria-label="Instagram"><FaInstagram /></a>
            <a href="#facebook"  aria-label="Facebook"><FaFacebookF /></a>
            <a href="#twitter"   aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        {/* Location 1 */}
        <div className="footer-col">
          <h5>Union Square</h5>
          <p>18 East 16th Street</p>
          <p>New York, NY 10003</p>
          <p className="footer-hours">Mon – Sun: 6 AM – 8 PM</p>
        </div>

        {/* Location 2 */}
        <div className="footer-col">
          <h5>Upper West Side</h5>
          <p>2014 Broadway</p>
          <p>New York, NY 10023</p>
          <p className="footer-hours">Mon – Sun: 7 AM – 7 PM</p>
        </div>

        {/* Links */}
        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul className="footer-links-list">
            <li><a href="#about">About Us</a></li>
            <li><a href="#menu">Our Menu</a></li>
            <li><a href="#catering">Catering</a></li>
            <li><a href="#wholesale">Wholesale</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Breads Bakery NYC. All rights reserved.</p>
      </div>

    </footer>
  );
}
