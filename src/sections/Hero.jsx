import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hi, my name is</p>
          <h1 className="hero-name">Priyusha Chigurupati.</h1>
          <h2 className="hero-title">I build things for the web & AI.</h2>
          <p className="hero-description">
            I'm a Software Engineer specializing in full-stack development and Artificial Intelligence.
            Currently pursuing an MS in AI, I blend classic software engineering with modern generative AI solutions.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="cta-primary">Check out my work</a>
            <a href="#contact" className="cta-secondary">Get in touch</a>
          </div>
        </div>
        
        <div className="hero-visual">
            {/* Abstract visual/shape/image can go here */}
            <div className="visual-circle"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
