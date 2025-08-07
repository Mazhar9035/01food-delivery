import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
            quis inventore autem modi itaque consequuntur non asperiores neque,
            eum sed ut odio veritatis id quae dolorem harum in velit
            voluptatibus.
          </p>
          <div className="footer-social-icons">
            <Link to="https://www.facebook.com/login.php/">
              <img src={assets.facebook_icon} alt="" />
            </Link>
            <Link to="https://x.com/i/flow/login">
              <img src={assets.twitter_icon} alt="" />
            </Link>
            <Link to="https://www.linkedin.com/login">
              <img src={assets.linkedin_icon} alt="" />
            </Link>
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+919035323760</li>
            <li>mdmazhargiyaraghar@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2025 @ Tomato.com - All Right Reseerved.
      </p>
    </div>
  );
};

export default Footer;
