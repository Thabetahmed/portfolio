import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { person, socialLinks } from '../../data/portfolio';
import { StarBurst } from '../ui/Decorations';
import { Reveal } from '../ui/Reveal';
import { SectionLabel } from '../ui/SectionLabel';
import { SocialIcon } from '../ui/SocialIcon';

export function Contact() {
  return (
    <section id="contact" className="contact-section section-anchor" aria-labelledby="contact-title">
      <div className="site-container">
        <Reveal className="contact-shell">
          <span className="contact-swatch contact-swatch--one" aria-hidden="true" />
          <span className="contact-swatch contact-swatch--two" aria-hidden="true" />
          <StarBurst className="contact-star" color="#f1b52b" />

          <div className="contact-card">
            <div className="contact-copy">
              <SectionLabel>Start a conversation</SectionLabel>
              <h2 id="contact-title">
                Let&apos;s build something <em>useful.</em>
              </h2>
              <p>
                I&apos;m interested in thoughtful research, engineering collaborations, and opportunities across applied AI and data science.
              </p>
              <div className="contact-detail-list">
                <a href={`mailto:${person.email}`}>
                  <Mail aria-hidden="true" size={18} />
                  <span>
                    <small>Email</small>
                    {person.email}
                  </span>
                </a>
                <a href="tel:+213562012836">
                  <Phone aria-hidden="true" size={18} />
                  <span>
                    <small>Phone</small>
                    {person.phone}
                  </span>
                </a>
                <p>
                  <MapPin aria-hidden="true" size={18} />
                  <span>
                    <small>Location</small>
                    {person.location}
                  </span>
                </p>
              </div>
            </div>

            <div className="contact-action-panel">
              <span className="contact-panel-tape" aria-hidden="true" />
              <p>Have a research or engineering problem in mind?</p>
              <a className="contact-email-button" href={`mailto:${person.email}`}>
                <Mail aria-hidden="true" size={19} />
                Say hello
                <ArrowUpRight aria-hidden="true" size={19} />
              </a>
              <div className="contact-socials" role="group" aria-label="Social links">
                {socialLinks.map((link) => {
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      aria-label={`${link.label}${link.external ? ' (opens in a new tab)' : ''}`}
                    >
                      <SocialIcon type={link.icon} size={18} />
                      {link.label}
                    </a>
                  );
                })}
              </div>
              <p className="contact-response-note">Verified contact channels: email, GitHub, and LinkedIn.</p>
            </div>
          </div>
        </Reveal>

        <footer className="site-footer">
          <p>© {new Date().getFullYear()} {person.name}</p>
          <p>Designed around verified work, built with React &amp; TypeScript.</p>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
