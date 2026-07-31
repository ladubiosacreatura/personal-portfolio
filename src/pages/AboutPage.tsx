import React from 'react';

export const AboutPage: React.FC = () => {
  return (
    <section className="page-section">
      <div className="content-container">
        <h1>About Me</h1>
        <p className="subtitle">STEI-K ITB Informatics Student</p>
        <p className="bio">
          I am currently pursuing my degree in Informatics at STEI-K ITB. My technical focus revolves around fullstack web development and game engineering.
        </p>
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Background &amp; Philosophy</h3>
          <p>
            I believe software development is the perfect intersection of logic and creativity. Whether I am architecting modular frontend code bases in React or optimizing engine physics in Godot, my focus remains on building clean, efficient, and user-friendly solutions.
          </p>
        </div>
      </div>
    </section>
  );
};