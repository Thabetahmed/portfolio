export type ArtworkKind = 'remote-sensing' | 'arabic-nlp' | 'drone-delivery';

export interface PersonProfile {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  introduction: string;
  about: string[];
  email: string;
  phone: string;
  location: string;
  cvPath: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface ProfileFact {
  label: string;
  value: string;
  detail: string;
  icon: 'location' | 'role' | 'education' | 'focus';
}

export interface Project {
  id: string;
  number: string;
  title: string;
  year: string;
  description: string;
  outcome: string;
  technologies: string[];
  repositoryUrl: string;
  artwork: ArtworkKind;
  imageSrc: string;
  imageAlt: string;
}

export interface JourneyItem {
  id: string;
  category: 'experience' | 'education' | 'community';
  organization: string;
  role: string;
  date: string;
  location: string;
  description: string;
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email';
  external: boolean;
}
