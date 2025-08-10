import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const HeaderCart = ({ _toggleCard, _cardOpen, handleCheckout }) => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);



  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`cart-section ${_cardOpen ? "active" : ""}`}>
      <div className="cart-header">
        <h3>Shopping Cart</h3>
        <button className="close-btn" onClick={_toggleCard}>
          ×
        </button>
      </div>

      <div className="cart-body">
        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-img">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="cart-details">
                <h4>{item.title}</h4>
                <p>Price: ${item.price}</p>
                {item.productType === "watches" ? null : (
                  <p>Size: {item.selectedSize}</p>
                )}
                <p>Subtotal: ${item.price * item.quantity}</p>
                <div className="cart-actions">
                  <div className="quantity">
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}>-</button>
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        updateQuantity(item.id, item.selectedSize, parseInt(e.target.value) || 1)
                      }
                    />
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="remove-btn">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cart-footer">
        <h6>Total: ${total.toFixed(2)}</h6>
        <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
};

export default HeaderCart;
