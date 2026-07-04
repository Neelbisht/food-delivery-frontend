import React, { useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currState === "Login") {
      console.log("Login Form Submitted");
      // TODO: Call Login API
    } else {
      console.log("Signup Form Submitted");
      // TODO: Call Signup API
    }
  };

  return (
    <div className="login-popup">

      <form
        className="login-popup-container"
        onSubmit={handleSubmit}
      >

        {/* Title */}

        <div className="login-popup-title">
          <h2>{currState}</h2>

          <img
            src={assets.cross_icon}
            alt="Close"
            onClick={() => setShowLogin(false)}
          />
        </div>

        {/* Inputs */}

        <div className="login-popup-inputs">

          {currState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your Name"
              required
            />
          )}

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

        </div>

        {/* Button */}

        <button type="submit">
          {currState === "Sign Up"
            ? "Create Account"
            : "Login"}
        </button>

        {/* Terms */}

        <div className="login-popup-condition">

          <input type="checkbox" required />

          <p>
            By continuing, I agree to the Terms of Use &
            Privacy Policy.
          </p>

        </div>

        {/* Toggle Login/Signup */}

        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrState("Sign Up")}>
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrState("Login")}>
              Login here
            </span>
          </p>
        )}

      </form>

    </div>
  );
};

export default LoginPopup;