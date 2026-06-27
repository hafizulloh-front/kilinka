import React from 'react';
import './Testimonials.css';

export default function Testimonials() {
  const reviews = [
    { name: 'Lao Aminoﬀ', role: 'Product Designer', text: 'I recently concluded a complete messaging revamp for an exciting com' },
    { name: 'Carla Dias', role: 'Product Designer', text: 'I recently concluded a complete messaging revamp for an exciting company' }
  ];

  return (
    <section className="testimonials container" id="reviews">
      <div className="testimonials-header">
        <h2>What Our Customers are Saying.</h2>
        <div className="slider-arrows">
          <button className="arrow">◀</button>
          <button className="arrow active">▶</button>
        </div>
      </div>
      <div className="reviews-grid">
        {reviews.map((rev, index) => (
          <div key={index} className="review-card">
            <p className="review-text">"{rev.text}"</p>
            <div className="user-info">
              <div className="user-avatar"><img src="./img/avatar1.png" alt="" />
              </div>
              <div>
                <h4>{rev.name}</h4>
                <span>{rev.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}