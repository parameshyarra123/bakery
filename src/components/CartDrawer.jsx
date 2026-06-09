import React from 'react';
import { FaTimes, FaTrash } from 'react-icons/fa';

export default function CartDrawer({ isOpen, onClose, cart, onIncrease, onDecrease, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      {/* Dark overlay behind the drawer */}
      {isOpen && <div className="cart-overlay" onClick={onClose}></div>}

      <div className={`cart-drawer ${isOpen ? 'cart-drawer-open' : ''}`}>

        {/* Header */}
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="cart-close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Empty state */}
        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <p>Add something delicious!</p>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />

                  <div className="cart-item-info">
                    <p className="cart-item-title">{item.title}</p>
                    <p className="cart-item-price">${item.price} each</p>

                    {/* Qty controls */}
                    <div className="qty-controls">
                      <button onClick={() => onDecrease(item.id)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onIncrease(item.id)}>+</button>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    <p className="cart-item-subtotal">${item.price * item.qty}</p>
                    <button className="remove-btn" onClick={() => onRemove(item.id)}>
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer with total and checkout */}
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span>${total}</span>
              </div>
              <button className="checkout-btn">Checkout</button>
              <button className="continue-btn" onClick={onClose}>Continue Shopping</button>
            </div>
          </>
        )}

      </div>
    </>
  );
}
