import React from 'react';
import type { ProjectCardProps } from '../types/portfolio';

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { title, description, technologies, githubUrl, liveUrl } = project;

  return (
    <div className="card">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tech-list">
          {technologies.map((tech: string) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="card-links">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
          >
            GitHub
          </a>
        )}
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
};