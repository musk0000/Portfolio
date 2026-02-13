import React from 'react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-content">
          <div className="education-card">
            <div className="education-header">
              <h3 className="education-degree">Bachelor of Information Technology (Hons)</h3>
              <span className="education-period">2022 – 2025</span>
            </div>
            <h4 className="education-institution">Quest International University</h4>
            <p className="education-location">Malaysia</p>
            <div className="education-achievements">
              <div className="achievement">
                <span className="achievement-label">Dean's List</span>
                <span className="achievement-value">2025</span>
              </div>
              <div className="achievement">
                <span className="achievement-label">GPA</span>
                <span className="achievement-value">3.84</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
