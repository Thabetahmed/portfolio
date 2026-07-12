import { BrainCircuit, ChartNoAxesCombined, Code2, Languages, Satellite } from 'lucide-react';
import { skillGroups } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionLabel } from '../ui/SectionLabel';

const icons = {
  ml: BrainCircuit,
  language: Languages,
  geo: Satellite,
  engineering: Code2,
  data: ChartNoAxesCombined,
};

export function Skills() {
  return (
    <section id="skills" className="skills-section section-anchor" aria-labelledby="skills-title">
      <div className="site-container">
        <Reveal className="skills-heading">
          <div>
            <SectionLabel>My toolkit</SectionLabel>
            <h2 id="skills-title">Tools for the full AI lifecycle.</h2>
          </div>
          <p>
            From model research and geospatial data to APIs, interfaces, and deployment-oriented engineering.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.id as keyof typeof icons];
            return (
              <Reveal key={group.id} className={`skill-group skill-group--${group.id}`} delay={index * 55}>
                <div className="skill-group-heading">
                  <span aria-hidden="true">
                    <Icon size={22} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <ul aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
