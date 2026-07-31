import React from 'react';
import { ProjectCard } from '../components/ProjectCard';
import type { Project } from '../types/portfolio';

const projectsData: Project[] = [
  {
    id: '1',
    title: 'React Portfolio Platform',
    description: 'A responsive developer portfolio built with React, TypeScript, and Vite featuring dynamic client-side routing.',
    technologies: ['React', 'TypeScript', 'Vite', 'CSS3'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com'
  },
  {
    id: '2',
    title: '2D Action Platformer',
    description: 'A platforming game created with Godot engine featuring custom physics and dynamic light systems.',
    technologies: ['Godot', 'GDScript', 'Game Design'],
    githubUrl: 'https://github.com'
  },
  {
    id: '3',
    title: 'Fullstack Task Manager',
    description: 'An interactive productivity web app with authentication and real-time database synchronization.',
    technologies: ['TypeScript', 'React', 'Node.js', 'Express'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com'
  }
];

export const ProjectsPage: React.FC = () => {
  return (
    <section className="projects-section">
      <div className="projects-container">
        <h2>Projects</h2>
        <p className="section-desc">
          A showcase of web applications, game prototypes, and software projects I've built.
        </p>
        <div className="projects-grid">
          {projectsData.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};