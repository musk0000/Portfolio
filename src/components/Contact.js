import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info" style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
            <p className="contact-description">
              I'm always open to discussing new opportunities, interesting projects, 
              or just having a conversation about technology and innovation.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:matimurak6@gmail.com">matimurak6@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💬</span>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="https://wa.me/60182705791" target="_blank" rel="noopener noreferrer">+60 18-270 5791</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+27659390595">+27 065939 0595</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>Gauteng, South Africa</p>
                </div>
              </div>
            </div>
            <div className="social-links">
              <a href="https://github.com/musk0000" target="_blank" rel="noopener noreferrer" className="social-button">
                <span>GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/nqobile-kagowa-8bb998269" target="_blank" rel="noopener noreferrer" className="social-button">
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
