import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../../img/logo.svg";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-col">
          <Link to="/" className="footer-logo-box">
            <img className="footer-logo" src={Logo} alt="Store Logo" />
          </Link>
          <p className="footer-about">
            Your trusted destination for electronics, accessories, and everyday
            essentials with fast shipping and great deals.
          </p>
          <div className="footer-socials">
            <a href="#facebook" aria-label="Facebook" className="footer-social-link">
              <FaFacebookF />
            </a>
            <a href="#instagram" aria-label="Instagram" className="footer-social-link">
              <FaInstagram />
            </a>
            <a href="#twitter" aria-label="Twitter" className="footer-social-link">
              <FaTwitter />
            </a>
            <a href="#youtube" aria-label="YouTube" className="footer-social-link">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/category/smartphones">Smartphones</Link></li>
            <li><Link to="/category/laptops">Laptops</Link></li>
            <li><Link to="/category/mens-watches">Watches</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Categories</h3>
          <ul className="footer-links">
            <li><Link to="/category/tablets">Tablets</Link></li>
            <li><Link to="/category/sunglasses">Sunglasses</Link></li>
            <li><Link to="/category/sports-accessories">Sports Accessories</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contect">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Info</h3>
          <div className="footer-contact">
            <div className="footer-contact-item">
              <MdLocationOn className="footer-contact-icon" />
              <span>Cairo, Egypt</span>
            </div>
            <div className="footer-contact-item">
              <MdPhone className="footer-contact-icon" />
              <span>+20 100 000 0000</span>
            </div>
            <div className="footer-contact-item">
              <MdEmail className="footer-contact-icon" />
              <span>support@store.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
          <div className="footer-payments">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcPaypal />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
