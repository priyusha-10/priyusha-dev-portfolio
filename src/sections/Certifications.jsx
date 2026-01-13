import React from 'react';
/* Reusing Skills/Section styles for consistency */

const Certifications = () => {
  const certifications = [
    {
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "Dec 2024 – Dec 2027",
      id: "0e36b2edc972461ca99e81f3914448dc"
    },
    {
      name: "Google Prompting Essentials Specialization",
      issuer: "Google",
      date: "Dec 2025",
      id: "N84DWBDG6UZQ"
    },
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp/Other",
      date: "Aug 2024",
      id: "priyusha_304-rwd"
    },
    {
      name: "Create a Website Using WordPress",
      issuer: "Coursera/Project Network",
      date: "Feb 2024",
      id: "6RVFT9U7MB24"
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">04. Certifications</h2>
        <div className="skills-grid"> 
          {certifications.map((cert, index) => (
            <div key={index} className="skill-card">
              <h3 className="skill-category-title" style={{border: 'none', marginBottom: '0.5rem'}}>
                {cert.name}
              </h3>
              <p style={{color: 'var(--text-secondary)', marginBottom: '0.5rem'}}>
                {cert.issuer}
              </p>
              <p style={{fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: 'var(--accent-secondary)'}}>
                {cert.date}
              </p>
              {cert.id && (
                <p style={{fontSize: '0.8rem', marginTop: '1rem', color: '#666'}}>
                  ID: {cert.id}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
