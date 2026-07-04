import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">

        <div className="footer-content-left">
          <h2 className="footer-logo">🍽️ KitchenHub</h2>

          <p>
            Bringing delicious meals from your favorite restaurants straight
            to your doorstep. Enjoy fast delivery, fresh ingredients, and a
            hassle-free ordering experience every day.
          </p>

          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="Facebook" />
            <img src={assets.twitter_icon} alt="Twitter" />
            <img src={assets.linkedin_icon} alt="LinkedIn" />
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>

          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>

          <ul>
            <li>123 Main Street, City</li>
            <li>Email: info@kitchenhub.com</li>
            <li>Phone: (123) 456-7890</li>
          </ul>
        </div>

      </div>

      <hr />

      <p className="footer-copyright">
        © 2026 KitchenHub. All Rights Reserved. Made with ❤️ using React &
        Node.js.
      </p>

    </div>
  );
};

export default Footer;