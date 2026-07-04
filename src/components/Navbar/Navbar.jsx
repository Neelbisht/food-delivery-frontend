import React, { useState, useContext } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { StoreContext } from "../../context/StoreContext";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);

  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="navbar">

      {/* Logo */}
      <Link to="/">
        <img
          src={assets.kitchen_logo}
          alt="KitchenHub Logo"
          className="kitchen_logo"
        />
      </Link>

      {/* Navbar Menu */}
      <ul className={`navbar-menu ${mobileMenu ? "active" : ""}`}>
        <li
          className={menu === "home" ? "active" : ""}
          onClick={() => {
            setMenu("home");
            setMobileMenu(false);
          }}
        >
          <Link to="/">Home</Link>
        </li>

        <li
          className={menu === "menu" ? "active" : ""}
          onClick={() => {
            setMenu("menu");
            setMobileMenu(false);
          }}
        >
          <HashLink smooth to="/#explore-menu">
            Menu
          </HashLink>
        </li>

        <li
          className={menu === "about" ? "active" : ""}
          onClick={() => {
            setMenu("about");
            setMobileMenu(false);
          }}
        >
          <Link to="/about">About Us</Link>
        </li>

        <li
          className={menu === "contact" ? "active" : ""}
          onClick={() => {
            setMenu("contact");
            setMobileMenu(false);
          }}
        >
          <HashLink smooth to="/#footer">
            Contact Us
          </HashLink>
        </li>

        <li
          className={menu === "mobile" ? "active" : ""}
          onClick={() => {
            setMenu("mobile");
            setMobileMenu(false);
          }}
        >
          <HashLink smooth to="/#app-download">
            Mobile App
          </HashLink>
        </li>
      </ul>

      {/* Right Section */}
      <div className="navbar-right">

        {/* Cart */}
        <Link to="/cart" className="navbar-search-icon">
          <img src={assets.basket_icon} alt="Cart" />
          {getTotalCartAmount() > 0 && <div className="dot"></div>}
        </Link>

        {/* Sign In */}
        <button onClick={() => setShowLogin(true)}>
          Sign In
        </button>

        {/* Hamburger */}
        <div
          className="menu-icon"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </div>
  );
};

export default Navbar;