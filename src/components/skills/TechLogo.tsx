import type { TechLogoName } from '../../types/content';
import { TECH_LOGOS } from './techLogos';

interface TechLogoProps {
  readonly name: TechLogoName;
  readonly className?: string;
}

/**
 * Logotipo monocromático de uma tecnologia, na cor do texto (`currentColor`),
 * para acompanhar o tema claro e o escuro. É decorativo: o nome da
 * tecnologia sempre aparece escrito ao lado.
 */
export function TechLogo({ name, className }: TechLogoProps) {
  const { viewBox, path } = TECH_LOGOS[name];

  return (
    <svg viewBox={viewBox} className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={path} />
    </svg>
  );
}
