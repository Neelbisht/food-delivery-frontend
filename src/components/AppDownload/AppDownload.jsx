import React from "react";
import "./AppDownload.css";
import { assets } from "../../assets/assets";

const AppDownload = () => {
  return (
    <section className="app-download" id="app-download">

      <div className="logo">
        <span>🍴</span>
        <h3>KitchenHub</h3>
      </div>

      <h1>
        Download the <span>KitchenHub</span> App
      </h1>

      <p className="app-description">
        Order delicious food anytime, anywhere with just a few taps.
        Enjoy lightning-fast delivery, secure payments, live order
        tracking, and exclusive daily offers.
      </p>

      <div className="feature-grid">

        <div className="card">
          <span>🚚</span>
          <div>
            <h4>Fast Delivery</h4>
            <p>Lightning-fast delivery at your doorstep.</p>
          </div>
        </div>

        <div className="card">
          <span>📍</span>
          <div>
            <h4>Live Tracking</h4>
            <p>Track your order from restaurant to home.</p>
          </div>
        </div>

        <div className="card">
          <span>💳</span>
          <div>
            <h4>Secure Payments</h4>
            <p>100% safe and secure payment methods.</p>
          </div>
        </div>

        <div className="card">
          <span>🎁</span>
          <div>
            <h4>Exclusive Offers</h4>
            <p>Get exciting discounts and rewards every day.</p>
          </div>
        </div>

      </div>

      <div className="store-buttons">
        <img src={assets.play_store} alt="Google Play" />
        <img src={assets.app_store} alt="App Store" />
      </div>

    </section>
  );
};

export default AppDownload;