import React, { useContext, useState } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cartItems,
    food_list,
    removeFromCart,
    getTotalCartAmount,
  } = useContext(StoreContext);

  const navigate = useNavigate();

  // Promo Code State
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  // Apply Promo Code
  const handlePromoCode = () => {
    const code = promoCode.trim().toUpperCase();

    if (code === "KITCHEN10") {
      setDiscount(0.10);
      alert("🎉 10% Discount Applied!");
    } else if (code === "KITCHEN20") {
      setDiscount(0.20);
      alert("🎉 20% Discount Applied!");
    } else {
      setDiscount(0);
      alert("❌ Invalid Promo Code");
    }
  };

  // Cart Calculations
  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal === 0 ? 0 : 40;
  const discountAmount = subtotal * discount;
  const total = subtotal - discountAmount + deliveryFee;

  return (
    <div className="cart">

      {/* Cart Items */}
      <div className="cart-items">

        <div className="cart-items-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <hr />

        {food_list.map((item) => {

          if (cartItems[item._id] > 0) {
            return (
              <div key={item._id}>

                <div className="cart-items-title cart-items-item">

                  <img src={item.image} alt={item.name} />

                  <p>{item.name}</p>

                  <p>₹{item.price}</p>

                  <p>{cartItems[item._id]}</p>

                  <p>₹{item.price * cartItems[item._id]}</p>

                  <p
                    className="cross"
                    onClick={() => removeFromCart(item._id)}
                  >
                    ✕
                  </p>

                </div>

                <hr />

              </div>
            );
          }

          return null;
        })}

      </div>

      {/* Cart Bottom */}
      <div className="cart-bottom">

        {/* Cart Total */}
        <div className="cart-total">

          <h2>Cart Totals</h2>

          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>₹{subtotal}</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <p>Discount</p>
            <p>-₹{discountAmount.toFixed(2)}</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>₹{deliveryFee}</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <b>Total</b>
            <b>₹{total.toFixed(2)}</b>
          </div>

          <button onClick={() => navigate("/order")}>
            PROCEED TO CHECKOUT
          </button>

        </div>

        {/* Promo Code */}
        <div className="cart-promocode">

          <p>If you have a promo code, enter it here.</p>

          <div className="cart-promocode-input">

            <input
              type="text"
              placeholder="Enter Promo Code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />

            <button onClick={handlePromoCode}>
              Apply
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;