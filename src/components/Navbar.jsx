import React, { useState } from 'react';
import { FaShoppingBag, FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';

const MENU_ITEMS = [
  { label: 'Sourdough Breads',  desc: 'Wild yeast, slow fermented' },
  { label: 'Croissants',        desc: 'Buttery, flaky layers' },
  { label: 'Babka & Sweet',     desc: 'Rich brioche & chocolate' },
  { label: 'Rye & Whole Grain', desc: 'Hearty & wholesome' },
  { label: 'Pastries',          desc: 'Danish, rolls & more' },
  { label: 'Seasonal Specials', desc: 'Limited daily bakes' },
];

export default function Navbar({ isMobileView, totalItems, onCartClick }) {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Breads <span>Bakery</span>
        </a>

        {/* DESKTOP nav — only shown when isMobileView is false */}
        {!isMobileView && (
          <div className="nav-links">
            <a onClick={() => scrollTo('home')}>Home</a>
            <a onClick={() => scrollTo('about')}>About</a>

            {/* Menu dropdown — hover to open */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button className="nav-dropdown-trigger">
                Menu <FaChevronDown className={`chevron ${menuOpen ? 'chevron-up' : ''}`} />
              </button>

              {menuOpen && (
                <div className="dropdown-panel">
                  <p className="dropdown-title">Our Baked Goods</p>
                  <div className="dropdown-grid">
                    {MENU_ITEMS.map(item => (
                      <button key={item.label} className="dropdown-item" onClick={() => scrollTo('menu')}>
                        <span className="dropdown-item-name">{item.label}</span>
                        <span className="dropdown-item-desc">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a onClick={() => scrollTo('gallery')}>Gallery</a>
            <a onClick={() => scrollTo('contact')}>Contact</a>
          </div>
        )}

        {/* Right side */}
        <div className="nav-right">
          <button className="cart-btn" onClick={onCartClick} aria-label="Cart">
            <FaShoppingBag />
            {totalItems > 0 && <span className="cart-badge-count">{totalItems}</span>}
          </button>

          {/* Hamburger — only shown when isMobileView is true */}
          {isMobileView && (
            <button className="hamburger-btn" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu — slides down when hamburger is clicked */}
      {isMobileView && mobileOpen && (
        <div className="mobile-menu">
          <a onClick={() => scrollTo('home')}>Home</a>
          <a onClick={() => scrollTo('about')}>About</a>
          <a onClick={() => scrollTo('menu')}>Menu</a>
          <a onClick={() => scrollTo('gallery')}>Gallery</a>
          <a onClick={() => scrollTo('contact')}>Contact</a>

          {/* Mobile dropdown items */}
          <div className="mobile-menu-divider">Our Baked Goods</div>
          {MENU_ITEMS.map(item => (
            <a key={item.label} className="mobile-menu-sub" onClick={() => scrollTo('menu')}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
