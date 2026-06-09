import React from 'react';
import ProductCard from './Productcard';
import ScrollReveal from './ScrollReveal';

export default function ProductList({ products, onAddToCart, onIncrease, onDecrease, cart }) {
  return (
    <section className="product-section" id="menu">
      <ScrollReveal>
        <div className="section-header">
          <h2>Our Signature Bakes</h2>
          <p>Handcrafted every morning with wild yeast and organic grains.</p>
        </div>
      </ScrollReveal>

      <div className="product-grid">
        {products.map((item, index) => {
          // Find this product in the cart
          const cartItem = cart.find(c => c.id === item.id);
          return (
            <ScrollReveal key={item.id} delayClass={`delay-${(index % 3) + 1}`}>
              <ProductCard
                product={item}
                cartItem={cartItem}
                onAddToCart={onAddToCart}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
              />
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
