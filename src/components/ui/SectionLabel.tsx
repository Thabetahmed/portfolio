import { Sparkles } from 'lucide-react';

interface SectionLabelProps {
  children: string;
  tone?: 'orange' | 'mustard' | 'green';
}

const toneClass = {
  orange: 'text-orange',
  mustard: 'text-mustard',
  green: 'text-forest',
};

export function SectionLabel({ children, tone = 'orange' }: SectionLabelProps) {
  return (
    <p className={`section-label ${toneClass[tone]}`}>
      <Sparkles aria-hidden="true" size={15} strokeWidth={2.2} />
      {children}
    </p>
  );
}
