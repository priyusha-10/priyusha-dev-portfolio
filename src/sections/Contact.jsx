import React from 'react';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container text-center">
        <h2 className="section-title">05. What's Next?</h2>
        <h3 className="contact-title">Get In Touch</h3>
        <p className="contact-text">
          I'm currently looking for new opportunities in Software Engineering and AI. 
          Whether you have a question or just want to say hi, my inbox is always open!
        </p>
        <div className="contact-links">
            <a href="mailto:ushasolo25@gmail.com" className="email-btn">
            Say Hello
            </a>
            <div className="social-links">
                <a href="https://linkedin.com/in/priyusha-tech" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                {/* Add GitHub if available in future */}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
