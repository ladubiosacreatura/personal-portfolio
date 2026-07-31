import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="main-footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} hugo.dev. All rights reserved.</p>
        <ul className="social-links">
          <li>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="mailto:example@email.com">Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
};