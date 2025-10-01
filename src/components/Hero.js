import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-text">
          <h1>Crack IELTS with Confidence</h1>
          <p>Join our expert-led courses and achieve your desired IELTS score</p>
          <a href="#" className="btn btn-primary hero-btn">Get Started</a>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1584697964403-7a7a3a1a7a7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            alt="Woman studying"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
