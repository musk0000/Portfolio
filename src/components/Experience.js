import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: "Genashtim Pte Ltd",
      position: "Remote Developer & IT Support Specialist",
      period: "12/2025 – Present",
      location: "Singapore",
      responsibilities: [
        "Provide ESG consultation and technical expertise",
        "Provide Level 1 support to internal and external users",
        "Log, track, prioritize, and resolve IT incidents and service requests",
        "End-User Support and System Setup & Configuration",
        "Account & Access Management",
        "Documentation & Knowledge Base maintenance",
        "Security & Compliance Awareness implementation"
      ]
    },
    {
      company: "QI Services (M) Sdn Bhd",
      position: "Associate Solutions Developer & IT Ops",
      period: "04/2025 – 10/2025",
      location: "Malaysia, Petaling Jaya",
      responsibilities: [
        "Enhanced existing e-commerce systems performance by integrating AI technologies and automation solutions",
        "Developed APIs and integrated with enterprise systems",
        "Implemented Continuous Integration (CI) system for improved collaboration",
        "IT infrastructure installation & maintenance",
        "System monitoring and maintenance",
        "Customer support and incident resolution",
        "Project management and troubleshooting",
        "Ensured applications meet security and compliance standards",
        "Data Entry & Customer Service audio management"
      ],
      highlight: true
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className={`experience-item ${exp.highlight ? 'highlighted' : ''}`}>
              <div className="experience-content">
                <div className="experience-header">
                  <h3 className="experience-position">{exp.position}</h3>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <h4 className="experience-company">{exp.company}</h4>
                <p className="experience-location">{exp.location}</p>
                <ul className="experience-responsibilities">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
