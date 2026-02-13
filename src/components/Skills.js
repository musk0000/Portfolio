import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: ["React", "Angular", "TypeScript", "JavaScript", "HTML", "CSS"],
      icon: "💻"
    },
    {
      category: "Backend Development",
      skills: ["PHP", "Python", "Node.js", "API Development"],
      icon: "⚙️"
    },
    {
      category: "Databases",
      skills: ["SQL", "MongoDB", "Database Design"],
      icon: "🗄️"
    },
    {
      category: "Data Analytics",
      skills: ["Power BI", "Data Visualization", "Analytics"],
      icon: "📊"
    },
    {
      category: "DevOps & Automation",
      skills: ["CI/CD", "System Integration", "Automation", "Git"],
      icon: "🔧"
    },
    {
      category: "Cloud & Services",
      skills: ["Azure", "Cloud Services", "API Integration"],
      icon: "☁️"
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="skill-header">
                <span className="skill-icon">{category.icon}</span>
                <h3 className="skill-category-name">{category.category}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
