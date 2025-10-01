import React from 'react';
import './Features.css';

const featuresData = [
  {
    icon: '🎤',
    title: 'Speaking Practice',
    description: 'Wek is approximations, inteats of seerem',
  },
  {
    icon: '📋',
    title: 'Mock Tests',
    description: 'Inteared cosk do go to masrale controls',
  },
  {
    icon: '🤖',
    title: 'AI Band Score',
    description: 'Visar. us tð neder Initable ecompatiivity',
  },
  {
    icon: '⏰',
    title: 'Flexible Learning',
    description: 'Mest is accements grew an all icients feonted',
  },
];

const Features = () => {
  return (
    <section className="features">
      <div className="container">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
