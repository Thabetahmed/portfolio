import { Mail } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';

interface SocialIconProps {
  type: SocialLink['icon'];
  size?: number;
}

export function SocialIcon({ type, size = 18 }: SocialIconProps) {
  if (type === 'email') return <Mail aria-hidden="true" size={size} />;

  if (type === 'linkedin') {
    return (
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.2 7.8H1.7V19h3.5V7.8ZM3.45 2.2a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1ZM22.3 12.6c0-3.38-1.8-4.95-4.22-4.95-1.94 0-2.82 1.07-3.3 1.82V7.8h-3.5V19h3.5v-5.55c0-1.46.28-2.88 2.1-2.88 1.8 0 1.82 1.68 1.82 2.98V19h3.5l.1-6.4Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1.7A10.3 10.3 0 0 0 8.75 21.8c.52.1.7-.23.7-.5v-1.98c-2.9.63-3.5-1.23-3.5-1.23-.47-1.2-1.16-1.52-1.16-1.52-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.31-.26-4.74-1.16-4.74-5.1 0-1.13.4-2.05 1.08-2.77-.11-.26-.47-1.32.1-2.74 0 0 .88-.28 2.83 1.06A9.8 9.8 0 0 1 12 6.58c.87 0 1.73.12 2.55.35 1.96-1.34 2.83-1.06 2.83-1.06.57 1.42.21 2.48.1 2.74.67.72 1.08 1.64 1.08 2.77 0 3.95-2.44 4.83-4.75 5.09.37.32.7.95.7 1.92v2.91c0 .28.2.61.72.5A10.3 10.3 0 0 0 12 1.7Z" />
    </svg>
  );
}
