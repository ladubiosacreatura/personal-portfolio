export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ProjectCardProps {
  project: Project;
}

export interface HeaderProps {
  isLightMode: boolean;
  onToggleTheme: () => void;
}