import React from 'react';
import './Newsletter.css';

export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container newsletter-box">
        <h3>Sign Up To Our Newsletter</h3>
        <p>Yours could be one of them.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <span className="mail-icon">✉️</span>
            <input type="email" placeholder="Enter your email" required />
          </div>
          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
}