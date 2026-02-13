import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text" style={{ width: '100%' }}>
            <p className="about-description">
            I am a results-driven Associate Software Engineer with a strong passion for transforming complex challenges into simple scalable solutions to enhance performance.
             My expertise are Core Development," "Data & Automation," and "Infrastructure".This allows me to adapt quickly 
             and contribute effectively across diverse technical environments. 
             I bring a versatile, hands-on approach and thrive in roles that
              require both problem-solving and continuous learning.
            </p>
            <p className="about-description">
              At QI Services (M) Sdn Bhd, I played a key role in enhancing existing e-commerce systems by integrating 
              AI technologies,google analytics,Business intelligence insights and automation solutions, significantly improving system performance and 
              operational efficiency. I thrive in collaborative environments where I can learn from others 
              while contributing to transformative projects.
            </p>
            <div className="target-roles">
              <h3>Seeking Opportunities In:</h3>
              <div className="roles-grid">
                <div className="role-card">
                  <h4>Developer</h4>
                  <p>Full-stack development with modern frameworks</p>
                </div>
                <div className="role-card">
                  <h4>Integration Specialist</h4>
                  <p>System integration and API development</p>
                </div>
                <div className="role-card">
                  <h4>Automation Engineer</h4>
                  <p>Process automation and CI/CD implementation</p>
                </div>
                <div className="role-card">
                  <h4>Data Engineer</h4>
                  <p>Data pipelines and analytics solutions</p>
                </div>
                <div className="role-card">
                  <h4>IT Support</h4>
                  <p>Technical support and infrastructure management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
