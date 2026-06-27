import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo"><span className="logo-icon"><img src="./img/LOGO.png" alt="" /></span> <strong>Digital</strong>Ocean</div>
          <p>Smart business</p>
          <p>Community</p>
        </div>
        <div>
          <h4>Resources</h4>
          <ul>
            <li>Start Business</li>
            <li>Digital Marketing</li>
            <li>Course Creation</li>
            <li>Business Accelerator</li>
          </ul>
        </div>
        <div>
          <h4>Mission</h4>
          <ul>
            <li>About Digital Analyst</li>
            <li>Team</li>
            <li>Become a Partner</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>041-774273</p>
          <p>hello@digitalanalyst.org</p>
          <p>Contact Form</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>© 2026 DigitalAnalyst.org. A 501 non-profit organization.</p>
          <div className="social-icons">
            <span>🌐</span> <span>🐦</span> <span>📺</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
