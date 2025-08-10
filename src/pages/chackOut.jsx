import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "../assets/style/chackOut.css";
import { useNavigate } from "react-router-dom";
import api from "../axios";
const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
  
    const { name, email, address, phone } = formData;
  
    if (!name || !email || !address || !phone) {
      alert("Please fill in all shipping details.");
      return;
    }
  
    // Simulate API call
    console.log("Order placed:", {
      customer: formData,
      items: cart,
      total,
    });
    api.post("/orders", {
      customer: formData,
      items: cart,
      total,
    })
    .then(() => {
      alert("✅ Order placed successfully!");
      clearCart();
      navigate("/");
      // No reset of form data
      setFormData({ name: "", email: "", address: "", phone: "" });
    })
    .catch((error) => {
      console.error("Error placing order:", error);
      alert("❌ Failed to place order. Please try again.");
    }); 
  
    clearCart();
    navigate("/");
    // No reset of form data
    setFormData({ name: "", email: "", address: "", phone: "" });
  };
  

  if (cart.length === 0) {
    return <p className="empty-cart-msg text-center mt-5">🛒 Your cart is empty.</p>;
  }

  return (
    <div className="checkout-container mt-5">
      <h2 className="mb-4">Checkout</h2>

      {/* Billing Form */}
      <form className="checkout-form mb-5" onSubmit={handlePlaceOrder}>
        <h3 className="mb-3">Billing Information</h3>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">Phone Number</label>
          <input
            type="text"
            id="phone"
            name="phone"
            className="form-control"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="address" className="form-label">Shipping Address</label>
          <textarea
            id="address"
            name="address"
            className="form-control"
            rows="3"
            value={formData.address}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="checkout-btn">Place Order</button>
      </form>

      {/* Order Summary */}
      <div className="order-summary">
        <h3 className="mb-3">Order Summary</h3>
        <ul className="list-unstyled">
          {cart.map((item) => (
            <li key={item.id} className="summary-item d-flex justify-content-between">
              <span>
                {item.title} (x{item.quantity}) {item.selectedSize ? ` - Size: ${item.selectedSize}` : ""}
              </span>
              <span>৳ {(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="summary-total d-flex justify-content-between mt-3">
          <strong>Total</strong>
          <strong>৳ {total.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
