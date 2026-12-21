import type { SVGProps } from 'react';

/** Nomes dos ícones disponíveis. */
export type IconName =
  | 'search'
  | 'arrowLeft'
  | 'arrowRight'
  | 'external'
  | 'download'
  | 'mail'
  | 'phone'
  | 'linkedin'
  | 'github'
  | 'menu'
  | 'close'
  | 'sun'
  | 'moon'
  | 'chevronDown'
  | 'arrowUp'
  | 'arrowDown'
  | 'check'
  | 'braces'
  | 'user';

/**
 * Traçados de cada ícone (grade 24×24, contorno de 1,75px).
 * Ficam num mapa para que novos ícones sejam só uma nova entrada.
 */
const ICON_PATHS: Record<IconName, string> = {
  search: 'M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Zm5.3-2.2L21 21',
  arrowLeft: 'M15 5l-7 7 7 7',
  arrowRight: 'M9 5l7 7-7 7',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  download: 'M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14',
  mail: 'M4 6h16v12H4zM4.5 6.5 12 12.5l7.5-6',
  phone:
    'M6.6 3.5h2.6l1.4 4-2 1.3a11.5 11.5 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a1.8 1.8 0 0 1-1.9 1.8A16.3 16.3 0 0 1 4.8 5.4a1.8 1.8 0 0 1 1.8-1.9Z',
  linkedin:
    'M4.5 9.5h3v10h-3zM6 4.5a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2ZM10.5 9.5h2.9v1.4c.5-.9 1.6-1.6 3.2-1.6 3 0 3.4 2 3.4 4.5v5.7h-3v-5c0-1.3-.1-2.6-1.6-2.6s-1.9 1.1-1.9 2.5v5.1h-3z',
  github:
    'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  moon: 'M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z',
  chevronDown: 'M6 9l6 6 6-6',
  arrowUp: 'M12 19V5m0 0-6 6m6-6 6 6',
  arrowDown: 'M12 5v14m0 0-6-6m6 6 6-6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  braces:
    'M9 4C7 4 6.5 5 6.5 7v2.5C6.5 11 5.5 12 4 12c1.5 0 2.5 1 2.5 2.5V17c0 2 .5 3 2.5 3M15 4c2 0 2.5 1 2.5 3v2.5c0 1.5 1 2.5 2.5 2.5-1.5 0-2.5 1-2.5 2.5V17c0 2-.5 3-2.5 3',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5a7.5 7.5 0 0 1 15 0',
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  readonly name: IconName;
  /** Tamanho em pixels (largura e altura). */
  readonly size?: number;
}

/**
 * Ícone em SVG embutido, sem dependências externas.
 * É decorativo por padrão (`aria-hidden`): o texto ao lado dá o significado.
 */
export function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      // O reset global usa `max-width: 100%`, o que deixaria o ícone encolher
      // até sumir numa linha flex apertada; o tamanho dele é fixo.
      style={{ flexShrink: 0 }}
      {...rest}
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
