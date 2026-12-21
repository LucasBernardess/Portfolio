import type { NavItem } from '../types/content';

/**
 * Identificadores das seções. Centralizá-los evita "strings mágicas"
 * espalhadas entre o menu, as seções e os links internos.
 */
export const SECTION_IDS = {
  about: 'sobre',
  experience: 'experiencia',
  projects: 'projetos',
  publications: 'publicacoes',
  skills: 'habilidades',
  contact: 'contato',
} as const;

/** Itens do menu principal, na ordem da página. */
export const navItems: readonly NavItem[] = [
  { id: SECTION_IDS.about, label: { pt: 'Sobre', en: 'About' } },
  { id: SECTION_IDS.experience, label: { pt: 'Experiência', en: 'Experience' } },
  { id: SECTION_IDS.projects, label: { pt: 'Projetos', en: 'Projects' } },
  { id: SECTION_IDS.publications, label: { pt: 'Publicações', en: 'Publications' } },
  { id: SECTION_IDS.skills, label: { pt: 'Habilidades', en: 'Skills' } },
  { id: SECTION_IDS.contact, label: { pt: 'Contato', en: 'Contact' } },
];

/** Prefixo do endereço que abre um projeto específico no carrossel. */
export const PROJECT_HASH_PREFIX = `#${SECTION_IDS.projects}/`;

/** Monta o endereço que abre o projeto `projectId` no carrossel. */
export function projectHref(projectId: string): string {
  return `${PROJECT_HASH_PREFIX}${projectId}`;
}

/** Monta o endereço de uma seção. */
export function sectionHref(sectionId: string): string {
  return `#${sectionId}`;
}
