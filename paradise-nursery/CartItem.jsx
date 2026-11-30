import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity, selectCartCount, selectCartTotal } from './CartSlice.jsx';

export default function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(selectCartCount);
  const totalAmount = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState(false);
  const increaseQuantity = item => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  const decreaseQuantity = item => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  const handleRemove = item => dispatch(removeItem(item.id));
  return <main className="cart-page">
    <div className="section-heading"><p className="eyebrow">Your selection</p><h1>Shopping Cart</h1><p>{totalQuantity} {totalQuantity === 1 ? 'plant' : 'plants'} in your cart</p></div>
    <div className="cart-layout">
      <section className="cart-items" aria-label="Cart items">
        {cartItems.length === 0 && <p className="empty-cart">Your cart is empty. Discover your next favorite plant!</p>}
        {cartItems.map(item => <article className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} width="130" height="110" />
          <div className="cart-item-details"><h2>{item.name}</h2><p>Unit price: ${item.price.toFixed(2)}</p>
            <div className="quantity-controls"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => decreaseQuantity(item)}>−</button><span aria-label="Quantity">{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => increaseQuantity(item)}>+</button></div>
          </div>
          <div className="line-total"><span>Total cost</span><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="delete-button" onClick={() => handleRemove(item)}>Delete</button></div>
        </article>)}
      </section>
      <aside className="cart-summary"><h2>Order summary</h2><div><span>Total plants</span><strong>{totalQuantity}</strong></div><div className="grand-total"><span>Total Cart Amount</span><strong aria-live="polite">${totalAmount.toFixed(2)}</strong></div>
        <button className="primary-button" onClick={() => setCheckoutMessage(true)}>Checkout</button>
        {checkoutMessage && <p className="checkout-message" role="status">Coming Soon! Checkout is not available yet.</p>}
        <button className="secondary-button" onClick={onContinueShopping}>Continue Shopping</button>
      </aside>
    </div>
  </main>;
}
