import React from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <>
      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className="profile-container">
            <img
              src="/temporaryprofile.jpeg"
              alt="Profile Picture"
              className="profile-pic"
            />
          </div>
          <h1>Hello! I'm Hugo</h1>
          <p className="subtitle">Informatics Student &amp; Developer</p>
          <p className="bio">
            I am a student from STEI-K ITB interested in fullstack web development and game
            development. I have experience with Unity, Godot, TypeScript, and React. Always
            learning new things everyday.
          </p>
          <Link to="/about" className="cta-button">
            More About Me
          </Link>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="skills-container">
          <h2>Skills</h2>
          <p className="section-desc">
            A few core technologies and disciplines I am currently focusing on:
          </p>
          <div className="skills-grid">
            <div className="card">
              <h3>Web Development</h3>
              <p>
                Building interactive, scalable user interfaces using modern systems like
                React and TypeScript.
              </p>
            </div>
            <div className="card">
              <h3>Game Development</h3>
              <p>
                Exploring engine mechanics within Godot and GDScript and creating entertaining
                games.
              </p>
            </div>
            <div className="card">
              <h3>Machine Learning</h3>
              <p>
                Exploring foundational algorithms and practical implementations in Python.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};