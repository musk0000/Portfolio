import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-name">Nqobile Kagowa</h1>
            <h2 className="hero-title">Associate Software Engineer</h2>
            <p className="hero-subtitle">
              Developer • Integration Specialist • Automation Engineer • Data Engineer • IT Support
            </p>
            <p className="hero-description">
              Results-driven professional focused on quality work, transforming goals into achievements 
              that exceed expectations. Specializing in system integration, automation, and performance enhancement.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="#projects" className="btn btn-secondary">View Projects</a>
            </div>
            <div className="hero-links">
              <a href="https://github.com/musk0000" target="_blank" rel="noopener noreferrer" className="social-link">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/nqobile-kagowa-8bb998269" target="_blank" rel="noopener noreferrer" className="social-link">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="/Photos/WhatsApp Image 2026-02-14 at 2.21.54 AM.jpeg" 
              alt="Nqobile Kagowa"
              className="profile-photo bounce-in"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
