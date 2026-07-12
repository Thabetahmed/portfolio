import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import type { ReactNode } from 'react';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'light' | 'orange';
  icon?: 'arrow' | 'external' | 'download' | 'none';
  external?: boolean;
  download?: boolean | string;
  className?: string;
  ariaLabel?: string;
}

const iconMap = {
  arrow: ArrowRight,
  external: ArrowUpRight,
  download: Download,
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  icon = 'arrow',
  external = false,
  download = false,
  className = '',
  ariaLabel,
}: ButtonLinkProps) {
  const Icon = icon === 'none' ? null : iconMap[icon];

  return (
    <a
      href={href}
      className={`button-link button-link--${variant} ${className}`}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      download={download || undefined}
      aria-label={ariaLabel}
    >
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" size={17} strokeWidth={2.2} /> : null}
    </a>
  );
}
