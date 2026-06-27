// src/components/AboutUs/AboutUs.jsx
import React from 'react';
import './AboutUs.css';

export default function AboutUs() {
  return (
    <section className="about-us container" id="about">
      <div className="about-image">
        <div className="mock-tech-image"><img src="./img/Image2.png" alt="" /></div>
      </div>
      <div className="about-content">
        <span className="subtitle">ABOUT US</span>
        <h2>Platform Dedicated To Promoting</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vestibulum sagittis ultrices. Consectetur adipiscing elit, fringilla quisque pulvinar.</p>
        <button className="btn-blue">What we do?</button>
      </div>
    </section>
  );
}