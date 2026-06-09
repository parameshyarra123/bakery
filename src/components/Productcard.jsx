import React from 'react';

export default function ProductCard({ product, onAddToCart, onIncrease, onDecrease, cartItem }) {
  const inCart = cartItem && cartItem.qty > 0;

  return (
    <div className="product-card">

      <div className="image-wrapper">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="card-body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>

        <div className="card-footer">
          <span className="product-price">${product.price}</span>

          {inCart ? (
            <div className="qty-controls">
              <button onClick={() => onDecrease(product.id)}>−</button>
              <span>{cartItem.qty}</span>
              <button onClick={() => onIncrease(product.id)}>+</button>
            </div>
          ) : (
            <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
              Add to Cart
            </button>
          )}
        </div>
      </div>

    </div>
  );
}
