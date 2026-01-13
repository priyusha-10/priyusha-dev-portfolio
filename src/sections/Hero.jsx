import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import '../styles/Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  
  const fullText = `Initializing Priyusha_Chigurupati_Portfolio...
> Loading specialized modules...
> [SUCCESS] Software Engineering
> [SUCCESS] Artificial Intelligence (DA Analy Spec)
> [SUCCESS] Full Stack Development
> [SUCCESS] System Architecture
> Status: ONLINE & Ready for Work.

Hello! I am a Software Engineer & AI Specialist.
I build intelligent systems and robust web applications.`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 30); // Typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        
        <div className="terminal-window">
          <div className="terminal-header">
            <div className="window-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="terminal-title">user@priyusha:~/portfolio</span>
          </div>
          
          <div className="terminal-body">
            <pre className="typewriter-text">
              {text}
              <motion.span 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="cursor"
              >█</motion.span>
            </pre>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.5 }}
            className="hero-actions"
          >
            <a href="#projects" className="cta-primary">
              Run program: ./view_work
            </a>
            <div className="social-icons">
               <a href="https://linkedin.com/in/priyusha-tech" target="_blank" area-label="LinkedIn"><FaLinkedin /></a>
               <a href="mailto:ushasolo25@gmail.com" area-label="Email"><FaEnvelope /></a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
