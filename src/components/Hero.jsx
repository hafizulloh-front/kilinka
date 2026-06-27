import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-content">
        <span className="subtitle">SMART BUSINESS</span>
        <h1>Connecting people is our <span>business</span></h1>
        <p>As a rule the organization settles on the inventive and media choices. We supply supporting statistics.</p>
        <div className="hero-buttons">
          <button className="btn-blue">Get Started</button>
          <button className="btn-play">▶ Play Video</button>
        </div>
      </div>
      <div className="hero-image">
    
        <div className="mock-illustration"><img src="./img/Image.png" alt="" /></div>
      </div>
    </section>
  );
}