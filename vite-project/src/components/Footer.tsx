import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Miraculous Music Station</h3>
          <p className="footer-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.
          </p>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-title">Download Our App</h3>
          <p className="footer-text">
            Go Mobile with our app. Listen to your favourite songs at just one click. Download Now!
          </p>
          <div className="download-buttons">
            <button className="store-btn">
              <span>Get it on</span>
              <span className="store-name">Google Play</span>
            </button>
            <button className="store-btn">
              <span>Download on the</span>
              <span className="store-name">App Store</span>
            </button>
            <button className="store-btn">
              <span>Download From</span>
              <span className="store-name">Windows Store</span>
            </button>
          </div>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-title">Subscribe</h3>
          <p className="footer-text">
            Subscribe to our newsletter and get latest updates and offers.
          </p>
          <div className="subscribe-form">
            <input type="text" placeholder="Enter Your Name" />
            <input type="email" placeholder="Enter Your Email" />
            <button className="signup-btn">Sign Me Up</button>
          </div>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-title">Contact Us</h3>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>Call Us: (+1) 202-535-0176, (+1) 2025-5501</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <span>Email Us: demo@gmail.com, dummy@mail.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>Walk in: 598 Old House Drive, London</span>
            </div>
          </div>
          <div className="social-icons">
            <span className="social-icon">f</span>
            <span className="social-icon">in</span>
            <span className="social-icon">t</span>
            <span className="social-icon">g+</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright @ 2022 The Miraculous Music Template. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;