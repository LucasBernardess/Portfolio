/**
 * Tipos do conteúdo do portfólio.
 *
 * Os componentes de interface dependem apenas destes contratos, nunca dos
 * arquivos de dados diretamente (princípio da inversão de dependência). Quem
 * liga dados e componentes é o `App.tsx`, a raiz de composição.
 */

/** Idiomas suportados pelo site. */
export type Locale = 'pt' | 'en';

/**
 * Valor traduzido: um item por idioma.
 * Mantém PT e EN lado a lado no mesmo objeto, o que facilita editar os dois juntos.
 */
export type Localized<T = string> = Readonly<Record<Locale, T>>;

/** Link genérico com rótulo traduzido. */
export interface LabeledLink {
  readonly label: Localized;
  readonly href: string;
}

/** Imagem com texto alternativo traduzido. */
export interface LocalizedImage {
  /** Caminho relativo dentro de `public/`. */
  readonly src: string;
  readonly alt: Localized;
}

/** Dados pessoais e de contato. */
export interface Profile {
  readonly name: string;
  /** Frase que resume a atuação, lida por leitores de tela e buscadores. */
  readonly role: Localized;
  /** Papéis exibidos um a um no topo da página, como se fossem digitados. */
  readonly roles: Localized<readonly string[]>;
  readonly introduction: Localized;
  readonly photo: LocalizedImage;
  readonly location: Localized;
  /** Parágrafos da seção "Sobre". */
  readonly summary: Localized<readonly string[]>;
  readonly email: string;
  /** Telefone no formato de exibição. */
  readonly phoneDisplay: string;
  /** Telefone só com dígitos e DDI, usado nos links `tel:` e WhatsApp. */
  readonly phoneDigits: string;
  readonly linkedinUrl: string;
  readonly githubUrl: string;
  /** Caminho relativo do PDF do currículo dentro de `public/`. */
  readonly resumePath: string;
}

/** Par rótulo/valor exibido na lista de fatos rápidos. */
export interface ProfileFact {
  readonly label: Localized;
  readonly value: Localized;
}

/** Um "resultado de busca" do painel de destaques. */
export interface SearchResult {
  readonly id: string;
  /** Trilha exibida acima do título, como numa página de resultados. */
  readonly path: Localized<readonly string[]>;
  readonly title: Localized;
  readonly snippet: Localized;
  /** Relevância entre 0 e 1; a lista é exibida em ordem decrescente. */
  readonly score: number;
  /** Âncora interna para onde o resultado leva. */
  readonly href: string;
}

/** Painel de destaques em forma de busca: a consulta e seus resultados ranqueados. */
export interface RankedSearch {
  readonly query: Localized;
  /**
   * Radicais destacados nos trechos, como o realce de termos de uma busca.
   * São explícitos (e não derivados da consulta) para manter a regra simples.
   */
  readonly highlightStems: Localized<readonly string[]>;
  readonly results: readonly SearchResult[];
}

/** Mês no formato ISO `AAAA-MM`. */
export type YearMonth = `${number}-${number}`;

/** Uma experiência profissional ou acadêmica. */
export interface Experience {
  readonly id: string;
  readonly role: Localized;
  readonly organization?: string;
  readonly start: YearMonth;
  /** Ausente quando a experiência está em andamento. */
  readonly end?: YearMonth;
  readonly description: Localized;
}

/**
 * Ilustração de cada slide do carrossel. É uma união discriminada por `kind`:
 * para criar um novo tipo de ilustração, basta acrescentar um membro aqui e
 * registrar o componente correspondente (ver `ProjectVisual.tsx`).
 */
export type ProjectVisual =
  | {
      readonly kind: 'app';
      readonly logoSrc: string;
      readonly logoAlt: Localized;
      readonly ticketLabel: Localized;
    }
  | {
      readonly kind: 'website';
      readonly domain: string;
      readonly headline: Localized;
      readonly plans: Localized<readonly string[]>;
      readonly cta: Localized;
    }
  | {
      readonly kind: 'crossTask';
      readonly search: Localized;
      readonly recommendation: Localized;
      readonly historyLabel: Localized;
      /**
       * Tags dos itens que o usuário consumiu. Unidas, viram a consulta exibida
       * no lado da busca, exatamente o que o Tag-Query faz.
       */
      readonly historyTags: Localized<readonly string[]>;
      /** Adaptação que leva a recomendação para a busca. */
      readonly toSearch: NamedAdaptation;
      /** Adaptação que leva a busca para a recomendação. */
      readonly toRecommendation: NamedAdaptation;
    }
  | {
      readonly kind: 'pipeline';
      /** Arquivo de configuração que descreve o experimento. */
      readonly fileName: string;
      /** Etapas do pipeline, na ordem em que rodam. */
      readonly stages: readonly string[];
      readonly search: Localized;
      readonly recommendation: Localized;
      /** Métricas comuns às duas tarefas. */
      readonly metrics: readonly string[];
      /** Legenda que explica que as métricas são as mesmas. */
      readonly metricsCaption: Localized;
    };

/** Adaptação entre tarefas, com uma legenda curta do que ela faz. */
export interface NamedAdaptation {
  readonly name: string;
  readonly caption: Localized;
}

/** Um projeto exibido no carrossel. */
export interface Project {
  /** Identificador usado no endereço `#projetos/<id>`. */
  readonly id: string;
  readonly title: string;
  readonly category: Localized;
  /** Onde ou quando: veículo de publicação, cliente, plataforma. */
  readonly context: Localized;
  readonly summary: Localized;
  /** Título da lista de destaques, ex.: "Contribuições" ou "O que foi feito". */
  readonly highlightsHeading: Localized;
  readonly highlights: Localized<readonly string[]>;
  /** Tecnologias e temas do projeto. */
  readonly tags: Localized<readonly string[]>;
  readonly links: readonly LabeledLink[];
  readonly visual: ProjectVisual;
}

/** Uma publicação científica. */
export interface Publication {
  readonly id: string;
  readonly authors: readonly string[];
  readonly title: string;
  readonly venue: Localized;
  readonly year: number;
  readonly type: Localized;
  readonly link: LabeledLink;
}

/** Grupo de habilidades. */
/**
 * Tecnologias que têm logotipo. Cada nome precisa de um traçado no registro
 * de `components/skills/techLogos.ts`; o TypeScript acusa se faltar algum.
 */
export type TechLogoName =
  | 'python'
  | 'java'
  | 'javascript'
  | 'typescript'
  | 'c'
  | 'react'
  | 'angular'
  | 'expo'
  | 'nodejs'
  | 'express'
  | 'spring'
  | 'pandas'
  | 'numpy'
  | 'scikitlearn'
  | 'huggingface'
  | 'mysql'
  | 'postgresql'
  | 'mongodb'
  | 'elasticsearch'
  | 'firebase'
  | 'googlecloud'
  | 'aws'
  | 'docker'
  | 'git';

/** Uma habilidade: tecnologias têm logotipo; áreas e práticas, só o nome. */
export interface Skill {
  readonly name: Localized;
  readonly logo?: TechLogoName;
}

/** Grupo de habilidades, exibido como um painel que abre e fecha. */
export interface SkillGroup {
  readonly id: string;
  readonly title: Localized;
  readonly skills: readonly Skill[];
}

/** Item do menu de navegação. */
export interface NavItem {
  /** `id` da seção de destino. */
  readonly id: string;
  readonly label: Localized;
}
