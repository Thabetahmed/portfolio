import { ArrowUpRight, CheckCircle2, GitFork } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-visual">
        <span className="project-number">{project.number}</span>
        <span className="project-year">{project.year}</span>
        <ProjectArtwork kind={project.artwork} src={project.imageSrc} alt={project.imageAlt} />
      </div>
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-outcome">
          <CheckCircle2 aria-hidden="true" size={16} strokeWidth={2.2} />
          <span>{project.outcome}</span>
        </div>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <a
          className="project-link"
          href={project.repositoryUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} repository on GitHub (opens in a new tab)`}
        >
          <GitFork aria-hidden="true" size={18} />
          View repository
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>
    </article>
  );
}
