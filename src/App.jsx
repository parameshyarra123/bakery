import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Gallery from './components/Gallery';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import './index.css';

const BAKERY_PRODUCTS = [
  { id: 1, title: "Signature Chocolate Babka", description: "Our world-famous rich brioche dough swirled with deep dark chocolate.", price: 14, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80" },
  { id: 2, title: "Handcrafted Sourdough", description: "Naturally leavened and slow-fermented for 36 hours for that perfect crust.", price: 9, image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&auto=format&fit=crop&q=80" },
  { id: 3, title: "Butter Croissant", description: "Classic French-style pastry with premium layers of golden butter.", price: 5, image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=600&auto=format&fit=crop&q=80" },
  { id: 4, title: "Cinnamon Roll", description: "Soft, fluffy rolls swirled with cinnamon and topped with cream cheese glaze.", price: 6, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80" },
  { id: 5, title: "Rustic Rye Bread", description: "Dense, hearty rye with a crackly crust and earthy flavor.", price: 10, image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&auto=format&fit=crop&q=80" },
  { id: 6, title: "Almond Danish", description: "Flaky pastry filled with almond cream and topped with toasted almonds.", price: 6, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&auto=format&fit=crop&q=80" },
];

export default function App() {
  const [viewMode, setViewMode] = useState('desktop');
  const [cart, setCart]         = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function increaseQty(id) {
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  }

  function decreaseQty(id) {
    setCart(prev =>
      prev.map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item)
          .filter(item => item.qty > 0)
    );
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // desktop = full nav links shown, tablet/mobile = hamburger
  const isMobileView = viewMode === 'mobile' || viewMode === 'tablet';

  return (
    <div className="app-shell">

      {/* Preview switcher lives OUTSIDE the frame so it's always visible */}
      <div className="top-bar">
        <div className="preview-switcher">
          <button className={`preview-btn ${viewMode === 'desktop' ? 'active' : ''}`} onClick={() => setViewMode('desktop')} title="Desktop">
            Desktop
          </button>
          <button className={`preview-btn ${viewMode === 'tablet' ? 'active' : ''}`} onClick={() => setViewMode('tablet')} title="Tablet">
            Tablet
          </button>
          <button className={`preview-btn ${viewMode === 'mobile' ? 'active' : ''}`} onClick={() => setViewMode('mobile')} title="Mobile">
            Mobile
          </button>
        </div>
      </div>

      {/* The preview frame — navbar is NOW inside so all overrides work */}
      <div className={`preview-frame preview-${viewMode}`}>
        <Navbar
          isMobileView={isMobileView}
          totalItems={totalItems}
          onCartClick={() => setCartOpen(true)}
        />
        <main>
          <Hero />
          <AboutUs />
          <ProductList
            products={BAKERY_PRODUCTS}
            onAddToCart={addToCart}
            onIncrease={increaseQty}
            onDecrease={decreaseQty}
            cart={cart}
          />
          <Gallery />
        </main>
        <Footer />
      </div>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onRemove={removeFromCart}
      />
    </div>
  );
}
