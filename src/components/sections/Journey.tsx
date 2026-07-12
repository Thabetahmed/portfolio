import { BriefcaseBusiness, GraduationCap, MapPin, UsersRound } from 'lucide-react';
import { journey } from '../../data/portfolio';
import type { JourneyItem } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionLabel } from '../ui/SectionLabel';

const categoryMeta: Record<
  JourneyItem['category'],
  { label: string; icon: typeof BriefcaseBusiness }
> = {
  experience: { label: 'Experience', icon: BriefcaseBusiness },
  education: { label: 'Education', icon: GraduationCap },
  community: { label: 'Community', icon: UsersRound },
};

export function Journey() {
  return (
    <section id="journey" className="journey-section section-anchor" aria-labelledby="journey-title">
      <div className="site-container">
        <Reveal className="journey-heading">
          <div>
            <SectionLabel>My path</SectionLabel>
            <h2 id="journey-title">
              Experience,
              <br />
              education <em>&amp;</em> community
            </h2>
          </div>
          <aside className="journey-trajectory" aria-label="Journey trajectory from 2022 to 2027">
            <div className="journey-trajectory-years">
              <span>2022</span>
              <i aria-hidden="true" />
              <span>2027</span>
            </div>
            <strong>Learn → research → build → share.</strong>
            <p>Formal AI study shaped by applied research, production work, and technical community practice.</p>
            <svg viewBox="0 0 250 54" aria-hidden="true">
              <path d="M5 41c42-2 48-29 84-25 37 4 46 28 83 16 24-8 38-22 68-20" />
              <path d="m224 4 17 8-12 15" />
            </svg>
          </aside>
        </Reveal>

        <div className="journey-motion-ribbon" aria-hidden="true">
          <span className="journey-motion-mobile">Research · Build · Test · Share</span>
          <div className="journey-motion-track">
            {[0, 1].map((copy) => (
              <span key={copy}>Research · Build · Test · Share · Research · Build · Test · Share ·&nbsp;</span>
            ))}
          </div>
        </div>

        <div className="journey-editorial-grid">
          {journey.map((item, index) => {
            const meta = categoryMeta[item.category];
            const Icon = meta.icon;
            return (
              <Reveal
                key={item.id}
                className={`journey-tile journey-tile--${item.id}`}
                delay={Math.min(index * 55, 180)}
              >
                <article className={`journey-card journey-card--${item.category} journey-card--${item.id}`}>
                  <span className="journey-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="journey-card-meta">
                    <span className="journey-category">
                      <Icon aria-hidden="true" size={15} />
                      {meta.label}
                    </span>
                    <time>{item.date}</time>
                  </div>
                  <div className="journey-card-content">
                    <h3>{item.role}</h3>
                    <p className="journey-organization">{item.organization}</p>
                    <p className="journey-location">
                      <MapPin aria-hidden="true" size={14} />
                      {item.location}
                    </p>
                    <p className="journey-description">{item.description}</p>
                    <ul className="journey-tags" aria-label={`${item.organization} focus areas`}>
                      {item.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="journey-card-arrow" aria-hidden="true">↗</span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
