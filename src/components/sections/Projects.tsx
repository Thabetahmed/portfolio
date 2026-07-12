import { projects } from '../../data/portfolio';
import { ProjectCard } from '../projects/ProjectCard';
import { ButtonLink } from '../ui/ButtonLink';
import { ScribbleArrow } from '../ui/Decorations';
import { Reveal } from '../ui/Reveal';
import { SectionLabel } from '../ui/SectionLabel';

export function Projects() {
  return (
    <section id="projects" className="projects-section section-anchor" aria-labelledby="projects-title">
      <div className="site-container projects-layout">
        <Reveal className="projects-intro">
          <SectionLabel tone="mustard">Selected work</SectionLabel>
          <h2 id="projects-title">
            Featured
            <br />
            projects
          </h2>
          <p>
            Public repositories that reflect my work across geospatial ML, Arabic language systems, and autonomous agents.
          </p>
          <ButtonLink
            href="https://github.com/Thabetahmed"
            variant="light"
            icon="external"
            external
            ariaLabel="View MAZOUZ AHMED THABET's GitHub profile (opens in a new tab)"
          >
            All public repositories
          </ButtonLink>
          <ScribbleArrow className="projects-arrow" />
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={70 * (index + 1)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
