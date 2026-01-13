import React from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "JavaScript", "TypeScript", "C", "Node.js", "SQL"]
    },
    {
      title: "Front-End",
      skills: ["React.js", "Redux", "React Hook Form", "React Router", "HTML5", "CSS3"]
    },
    {
      title: "Back-End & Databases",
      skills: ["Express.js", "RESTful APIs", "PostgreSQL", "MySQL", "MongoDB"]
    },
    {
      title: "AI & Machine Learning",
      skills: ["LLMs", "Prompt Engineering", "GenAI Tools", "Data Pipelines"]
    },
    {
      title: "Cloud & Tools",
      skills: ["AWS (EC2, S3, Glue, ECS)", "Docker", "Git", "CI/CD", "Postman", "Swagger"]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">02. Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card">
              <h3 className="skill-category-title">{category.title}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, i) => (
                  <li key={i} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
