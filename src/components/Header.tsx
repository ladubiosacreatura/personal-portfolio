import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import type { HeaderProps } from '../types/portfolio';

export const Header: React.FC<HeaderProps> = ({ isLightMode, onToggleTheme }) => {
  return (
    <header className="main-header">
      <div className="header-container">
        <div className="title">
          <Link to="/">hugo.dev</Link>
        </div>
        <div className="header-buttons">
          <nav className="main-nav">
            <ul>
              <li>
                <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Projects
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
                  About
                </NavLink>
              </li>
            </ul>
          </nav>
          <button
            id="theme-toggle"
            className="theme-toggle"
            aria-label="Toggle theme"
            onClick={onToggleTheme}
          >
            {isLightMode ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
};