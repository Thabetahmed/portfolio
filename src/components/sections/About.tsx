import { person } from '../../data/portfolio';
import { LoopyLine } from '../ui/Decorations';
import { Reveal } from '../ui/Reveal';
import { SectionLabel } from '../ui/SectionLabel';

export function About() {
  return (
    <section id="about" className="about-section section-anchor" aria-labelledby="about-title">
      <div className="site-container about-grid">
        <Reveal className="about-visual-wrap">
          <p className="about-vertical-label" aria-hidden="true">
            About me
          </p>
          <aside className="about-field-note" aria-label="Research perspective">
            <div className="field-note-meta">
              <span>Field note / 01</span>
              <span>AI → use</span>
            </div>
            <p className="field-note-thesis">
              Context <em>before</em> complexity.
            </p>
            <svg className="field-note-trace" viewBox="0 0 280 72" aria-hidden="true" focusable="false">
              <path d="M3 50c24 0 29-25 50-25 24 0 26 31 51 31 26 0 28-45 56-45 25 0 26 34 48 34 28 0 31-26 67-30" />
              <circle cx="53" cy="25" r="4" />
              <circle cx="104" cy="56" r="4" />
              <circle cx="160" cy="11" r="4" />
              <circle cx="208" cy="45" r="4" />
            </svg>
            <ul>
              <li><span>01</span><strong>Scarce data</strong></li>
              <li><span>02</span><strong>Local context</strong></li>
              <li><span>03</span><strong>Real deployment</strong></li>
            </ul>
            <p className="field-note-footer">
              Constraint <span>→</span> evidence <span>→</span> system
            </p>
          </aside>
        </Reveal>

        <Reveal className="about-copy" delay={80}>
          <SectionLabel>How I think</SectionLabel>
          <h2 id="about-title">
            Curious about hard problems. <em>Practical about impact.</em>
          </h2>
          <span className="about-underline" aria-hidden="true" />
          {person.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-focus-line">
            <span>My working range</span>
            <strong>Research notebooks → production interfaces</strong>
          </div>
          <LoopyLine className="about-loop" />
        </Reveal>

      </div>
    </section>
  );
}
