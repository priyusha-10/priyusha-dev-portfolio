import React from 'react';
import '../styles/Section.css'; // Reusable section styles

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">01. About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a motivated <strong>Software Engineering student</strong> pursuing a Master’s degree in 
              <strong> Artificial Intelligence</strong> at Indiana Wesleyan University. 
              With nearly 3 years of professional experience, I specialize in building full-stack applications 
              and web-based user interfaces using <strong>JavaScript</strong>, <strong>React</strong>, and <strong>C</strong>.
            </p>
            <p>
              My expertise spans the full software development life-cycle, including system design, debugging, testing, 
              and integration. I have a strong focus on creating tools to eliminate repetitive tasks and interface 
              with complex systems.
            </p>
            <p>
              I am eager to gain exposure to the Financial Services Industry while working alongside software engineering 
              teams, applying strong analytical and interpersonal skills to assist in problem-solving and ad hoc projects 
              in a fast-paced environment.
            </p>
          </div>
          {/* Detailed list or small skills summary could go here, or image */}
        </div>
      </div>
    </section>
  );
};

export default About;
