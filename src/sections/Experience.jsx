import React from 'react';
import '../styles/Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: "AVJ Inc",
      role: "Software Engineer",
      period: "Feb 2024 – Nov 2025",
      points: [
        "Collaborated closely with software engineering teams in an agile environment, participating in sprint planning, daily stand-ups, and code reviews.",
        "Designed and developed responsive front-end web applications using React.js and Redux, optimized for AI-driven and GenAI products.",
        "Assisted in developing back-end services with Node.js and Express.js, creating RESTful APIs to automate workflows.",
        "Built systems to interface with third-party services through secure API integrations (OAuth 2.0).",
        "Optimized PostgreSQL databases with advanced SQL queries, increasing performance by 20%.",
        "Configured CI/CD pipelines under DevOps principles for faster iteration and deployment.",
        "Prepared comprehensive API documentation using Swagger, reducing onboarding time by 30%."
      ]
    },
    {
      company: "Exalent Inc",
      role: "Software Engineer",
      period: "Feb 2023 – Jan 2024",
      points: [
        "Designed and developed responsive front-end web applications using React.js and Redux.",
        "Worked alongside development teams to design and build full-stack applications with responsive web-based user interfaces.",
        "Assisted in developing back-end services with Node.js and Express.js.",
        "Built systems to interface with third-party services through secure API integrations.",
        "Optimized PostgreSQL databases with advanced SQL queries and indexing.",
        "Contributed to ad hoc projects by rapidly learning and applying emerging tools and frameworks."
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">03. Professional Experience</h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-header">
                <h3 className="company-name">{exp.company}</h3>
                <span className="experience-period">{exp.period}</span>
              </div>
              <h4 className="role-title">{exp.role}</h4>
              <ul className="experience-points">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
