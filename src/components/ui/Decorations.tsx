interface StarBurstProps {
  className?: string;
  color?: string;
}

export function StarBurst({ className = '', color = 'currentColor' }: StarBurstProps) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="m50 3 7.4 31.7L80 12 65.3 42.6 98 36l-30.4 14L97 66 64.8 58.1 78 89 56.8 65.2 49 98l-6.9-32.2L20 90l14.3-31L2 67l29.3-16.3L2 36l32 6.2L20.5 11l22.1 23.9L50 3Z"
        fill={color}
      />
    </svg>
  );
}

export function ScribbleArrow({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 72" aria-hidden="true">
      <path
        d="M7 13c18 45 49 37 46 14-2-18-25-11-18 9 7 21 40 24 57 6 17-19 37-13 62 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="m145 39 12 13-17 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LoopyLine({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 88" aria-hidden="true">
      <path
        d="M8 72c14-9 12-34 29-36 16-2 23 20 8 24-18 5-19-30 4-42 25-13 33 22 19 35-10 10-25-4-15-18 15-20 47-7 66-22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
