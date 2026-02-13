import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          © {new Date().getFullYear()} Nqobile Kagowa. All rights reserved.
        </p>
        <p className="footer-note">
          The Future is Now
        </p>
      </div>
    </footer>
  );
};

export default Footer;
