import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Smart Real-Time Dashboard for Analytics",
      description: "A web-based analytics dashboard for business insights with live data visualization.",
      features: [
        "Live data visualization for sales, user activity, and geographic data",
        "Automatic country identification with corresponding flag display",
        "In-depth views for detailed data analysis and insights"
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      tech: ["React", "Power BI", "Data Visualization"]
    },
    {
      title: "Voice to Text Customer Support Analyzer",
      description: "A web app that analyzes customer call recordings using Azure Cognitive Services.",
      features: [
        "Speech-to-text transcription",
        "Keyword detection",
        "Sentiment analysis"
      ],
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
      tech: ["Azure Cognitive Services", "Python", "Web App"]
    },
    {
      title: "Voice log Filter",
      description: "Web App for customer service Centre to filter and manage voice recordings.",
      features: [
        "Filter out Voice recordings & retrieve",
        "Store recordings in Azure blob",
        "Implement Single Sign On (SSO)"
      ],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      tech: ["Azure Blob", "SSO", "Web App"]
    },
    {
      title: "AR & VR App",
      description: "Modern web app to enhance market share with virtual try-on, 3D view and Augmented Reality.",
      features: [
        "Virtual try-on functionality",
        "3D product view",
        "Augmented Reality integration"
      ],
      image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80",
      tech: ["AR/VR", "Web App", "3D Rendering"]
    },
    {
      title: "SMS Bulk Solution",
      description: "Web application providing SMS solution for Sub-Saharan African countries global support centers.",
      features: [
        "Bulk SMS functionality",
        "Multi-country support",
        "Global support center integration"
      ],
      image: "https://util.bitrixsoft.com/upload/bx24vendor/02b/k33o7yh6s51a963pqkw5qs6sv6sa5cow/sms_twillio.jpg",
      tech: ["Web App", "SMS API", "Multi-region"]
    },
    {
      title: "Courier Tracking Solution",
      description: "Backend server using Telegram and WhatsApp platforms to notify customers and automate order changes.",
      features: [
        "Multi-platform notifications (Telegram & WhatsApp)",
        "Customer order automation",
        "Real-time tracking updates"
      ],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      tech: ["Backend", "Telegram API", "WhatsApp API", "Automation"]
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image-container">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-overlay">
                  <div className="project-tech">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-features">
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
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

export default Projects;
