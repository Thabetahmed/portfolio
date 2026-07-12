import { BrainCircuit, BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react';
import { profileFacts } from '../../data/portfolio';
import type { ProfileFact } from '../../types/portfolio';

const icons: Record<ProfileFact['icon'], typeof MapPin> = {
  location: MapPin,
  role: BriefcaseBusiness,
  education: GraduationCap,
  focus: BrainCircuit,
};

export function ProfileStrip() {
  return (
    <section className="profile-strip" aria-label="Profile at a glance">
      <div className="site-container profile-strip-grid">
        {profileFacts.map((fact) => {
          const Icon = icons[fact.icon];
          return (
            <article key={fact.label} className="profile-fact">
              <span className={`profile-fact-icon profile-fact-icon--${fact.icon}`} aria-hidden="true">
                <Icon size={22} strokeWidth={2} />
              </span>
              <span>
                <small>{fact.label}</small>
                <strong>{fact.value}</strong>
                <em>{fact.detail}</em>
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
