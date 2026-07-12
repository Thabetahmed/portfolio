import type { ArtworkKind } from '../../types/portfolio';

interface ProjectArtworkProps {
  kind: ArtworkKind;
  src: string;
  alt: string;
}

export function ProjectArtwork({ kind, src, alt }: ProjectArtworkProps) {
  return (
    <div className={`project-artwork project-artwork--${kind}`}>
      <img src={src} alt={alt} width="1200" height="800" loading="lazy" decoding="async" />
      <span className="project-artwork-sheen" aria-hidden="true" />
    </div>
  );
}
