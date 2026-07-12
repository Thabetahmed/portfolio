import { Download } from 'lucide-react';
import { person } from '../../data/portfolio';
import { StarBurst } from '../ui/Decorations';
import { ButtonLink } from '../ui/ButtonLink';

export function Hero() {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            Hey, I&apos;m Mazouz Ahmed Thabet
            <span className="hero-rays" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </p>

          <h1 id="hero-title" className="hero-title">
            Building <span>data-efficient AI</span> for{' '}
            <em>
              real-world
              <svg viewBox="0 0 286 18" aria-hidden="true">
                <path d="M4 11c57-6 171-9 278-3" />
              </svg>
            </em>{' '}
            systems.
          </h1>

          <p className="hero-introduction">{person.introduction}</p>

          <div className="hero-actions" aria-label="Portfolio actions">
            <ButtonLink href="#projects" variant="primary">
              View projects
            </ButtonLink>
            <ButtonLink
              href={person.cvPath}
              variant="outline"
              icon="download"
              download="MAZOUZ_AHMED_THABET_CV.pdf"
              ariaLabel={`Download ${person.name}'s CV as a PDF`}
            >
              Download CV
            </ButtonLink>
          </div>

          <p className="hero-cv-note">
            <Download aria-hidden="true" size={14} />
            Verified experience, education, and research details
          </p>
        </div>

        <figure className="portrait-stage">
          <div className="portrait-paper" aria-hidden="true">
            <svg className="portrait-contours" viewBox="0 0 520 600">
              <path d="M25 94c86-82 175-48 231-5 54 42 107 18 180 71 68 50 57 139 3 179-55 41-60 87-20 139 35 45 9 94-54 96" />
              <path d="M64 120c66-55 136-28 184 11 52 43 112 14 168 68 42 40 28 95-14 129-72 57-63 115-19 167" />
              <path d="M108 155c51-32 99-13 137 20 51 45 104 11 145 55 31 34 7 75-29 104-46 36-52 78-24 120" />
            </svg>
          </div>
          <div className="portrait-sun" aria-hidden="true" />
          <div className="portrait-ring" aria-hidden="true" />
          <StarBurst className="portrait-star" color="#173f35" />
          <span className="portrait-spark" aria-hidden="true">✦</span>

          <picture>
            <source srcSet="/assets/ahmed-portrait.webp" type="image/webp" />
            <img
              className="portrait-image"
              src="/assets/ahmed-portrait.png"
              alt="Illustrated portrait of Mazouz Ahmed Thabet wearing glasses and a dark green polo shirt"
              width="900"
              height="1200"
              fetchPriority="high"
              decoding="async"
            />
          </picture>

          <figcaption className="portrait-note">
            <span>Applied ML</span>
            <span>Arabic NLP</span>
            <span>Scientific AI</span>
            <StarBurst className="portrait-note-star" color="#173f35" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
