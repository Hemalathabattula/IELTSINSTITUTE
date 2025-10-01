import React from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    name: 'Jane Doe',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    quote: 'I improved my band score from 6.0 to 7.5 in just 2 months!',
  },
  {
    name: 'John Smith',
    photo: 'https://randomuser.me/api/portraits/men/46.jpg',
    quote: 'The mock tests helped me prepare better for the exam.',
  },
  {
    name: 'Sarah Lee',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
    quote: 'The AI band score feature gave me a clear idea of my strengths and weaknesses.',
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What our students say</h2>
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <img src={testimonial.photo} alt={testimonial.name} className="testimonial-photo" />
              <h3>{testimonial.name}</h3>
              <p>{testimonial.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
