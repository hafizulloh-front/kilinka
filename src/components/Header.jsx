// src/components/Header/Header.jsx
import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="header container">
      <div className="logo">
        <span className="logo-icon"><img src="./img/LOGO.png" alt="" /></span> <strong>Digital</strong>Ocean
      </div>
      <nav className="nav-menu">
        <a href="#home" className="active">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#reviews">Reviews</a>
      </nav>
      <button className="btn-get-started">Get Started</button>
    </header>
  );
}