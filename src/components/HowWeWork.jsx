// src/components/HowWeWork/HowWeWork.jsx
import React from 'react';
import './HowWeWork.css';

export default function HowWeWork() {
  const steps = [
    { icon: '🚀', title: 'Start Design', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { icon: '⚙️', title: 'Go to Code', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { icon: '📋', title: 'Final Delivered', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' }
  ];

  return (
    <section className="how-we-work container" id="services">
      <h2>How We Work</h2>
      <div className="steps-grid">
        {steps.map((step, index) => (
          <div key={index} className="step-card">
            <div className="icon-circle">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}