import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <span className="logo-text">IELTS</span>
          <span className="logo-highlight">INSTITUTE</span>
        </div>
        <nav className="nav">
          <ul className="nav-list">
            <li><a href="#">Home</a></li>
            <li><a href="#">Courses</a></li>
            <li><a href="#">Mock Tests</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
        <a href="#" className="btn btn-primary">Get Started</a>
      </div>
    </header>
  );
};

export default Header;
