import type { Localized } from '../types/content';

/**
 * Textos fixos da interface (rótulos, botões, legendas acessíveis).
 * O conteúdo do portfólio fica em `src/data`; aqui ficam só os textos da UI.
 */
export const ui = {
  meta: {
    title: {
      pt: 'Lucas Eduardo Bernardes | Desenvolvimento e pesquisa',
      en: 'Lucas Eduardo Bernardes | Development and research',
    },
  },
  header: {
    skipToContent: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
    mainNavigation: { pt: 'Navegação principal', en: 'Main navigation' },
    openMenu: { pt: 'Abrir menu', en: 'Open menu' },
    closeMenu: { pt: 'Fechar menu', en: 'Close menu' },
    menu: { pt: 'Menu', en: 'Menu' },
    homeLink: { pt: 'Ir para o início', en: 'Go to top' },
  },
  theme: {
    /** Rótulo do interruptor; ligado significa tema escuro. */
    darkMode: { pt: 'Modo escuro', en: 'Dark mode' },
  },
  language: {
    groupLabel: { pt: 'Idioma', en: 'Language' },
    /**
     * Rótulo do botão de cada idioma, indexado pelo idioma de DESTINO e escrito
     * nele: quem lê português encontra "Mudar para português" mesmo na versão em inglês.
     */
    switchTo: { pt: 'Mudar para português', en: 'Switch to English' },
  },
  hero: {
    viewProjects: { pt: 'Ver projetos', en: 'See projects' },
    downloadResume: { pt: 'Baixar currículo (PDF)', en: 'Download résumé (PDF)' },
    profilesLabel: { pt: 'Perfis e contato', en: 'Profiles and contact' },
    scrollCue: { pt: 'Ir para a seção Sobre', en: 'Go to the About section' },
  },
  highlights: {
    searchRegion: {
      pt: 'Destaques da trajetória em formato de busca',
      en: 'Career highlights shown as search results',
    },
    queryLabel: { pt: 'Consulta', en: 'Query' },
    resultsCaption: {
      pt: (count: number) => `${count} resultados ordenados por relevância`,
      en: (count: number) => `${count} results ranked by relevance`,
    },
    scoreLabel: {
      pt: (score: string) => `relevância ${score}`,
      en: (score: string) => `relevance ${score}`,
    },
  },
  about: {
    title: { pt: 'Sobre', en: 'About' },
  },
  experience: {
    title: { pt: 'Experiência', en: 'Experience' },
    present: { pt: 'atual', en: 'present' },
  },
  projects: {
    title: { pt: 'Projetos', en: 'Projects' },
    intro: {
      pt: 'Produtos que ajudei a construir e pesquisas sobre ranking, de um app nas lojas a artigos em conferências.',
      en: 'Products I helped build and research on ranking, from an app in the stores to conference papers.',
    },
    carouselLabel: { pt: 'Projetos em destaque', en: 'Featured projects' },
    tabsLabel: { pt: 'Escolha um projeto', en: 'Choose a project' },
    previous: { pt: 'Projeto anterior', en: 'Previous project' },
    next: { pt: 'Próximo projeto', en: 'Next project' },
    slideLabel: {
      pt: (position: number, total: number, title: string) => `${position} de ${total}: ${title}`,
      en: (position: number, total: number, title: string) => `${position} of ${total}: ${title}`,
    },
    counter: {
      pt: (position: number, total: number) => `${position} de ${total}`,
      en: (position: number, total: number) => `${position} of ${total}`,
    },
    tags: { pt: 'Tecnologias e temas', en: 'Tools and topics' },
  },
  publications: {
    title: { pt: 'Publicações', en: 'Publications' },
  },
  skills: {
    title: { pt: 'Habilidades', en: 'Skills' },
    intro: { pt: 'Ferramentas e áreas com que trabalho.', en: 'Tools and areas I work with.' },
  },
  contact: {
    title: { pt: 'Contato', en: 'Contact' },
    intro: {
      pt: 'Não seja tímido, entre em contato pelos seguintes canais:',
      en: 'Don’t be shy, get in touch through any of these channels:',
    },
    email: { pt: 'E-mail', en: 'Email' },
    phone: { pt: 'Telefone e WhatsApp', en: 'Phone and WhatsApp' },
    linkedin: { pt: 'LinkedIn', en: 'LinkedIn' },
    github: { pt: 'GitHub', en: 'GitHub' },
    resume: { pt: 'Currículo', en: 'Résumé' },
    resumeAction: { pt: 'Baixar PDF', en: 'Download PDF' },
  },
  footer: {
    builtWith: {
      pt: 'Feito com React e TypeScript.',
      en: 'Built with React and TypeScript.',
    },
  },
  externalLink: {
    opensInNewTab: { pt: '(abre em nova aba)', en: '(opens in a new tab)' },
  },
} as const satisfies Record<string, Record<string, Localized<unknown>>>;
