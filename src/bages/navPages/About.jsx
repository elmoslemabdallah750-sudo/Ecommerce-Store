import React from "react";
import { FaShippingFast, FaShieldAlt, FaHeadset } from "react-icons/fa";
import "./navpages.css";

const About = () => {
  return (
    <div className="nav-page-container">
      <div className="nav-page-header">
        <h2>About Us</h2>
        <p>Learn more about our store and what makes us different.</p>
      </div>

      <div className="about-hero">
        <h3>Welcome to Our Store</h3>
        <p>
          We bring you the latest electronics, smartphones, laptops, watches,
          and everyday accessories at competitive prices. Our goal is to deliver
          a fast, reliable, and enjoyable online shopping experience with
          trusted quality and customer-first support.
        </p>
      </div>

      <div className="about-features">
        <div className="about-card">
          <FaShippingFast className="about-card-icon" />
          <h4>Fast Delivery</h4>
          <p>Quick and reliable shipping right to your doorstep.</p>
        </div>
        <div className="about-card">
          <FaShieldAlt className="about-card-icon" />
          <h4>Trusted Quality</h4>
          <p>100% authentic products backed by quality guarantees.</p>
        </div>
        <div className="about-card">
          <FaHeadset className="about-card-icon" />
          <h4>24/7 Support</h4>
          <p>Friendly customer care ready to help whenever you need.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
