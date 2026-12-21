import type { Publication } from '../types/content';

/** Publicações, da mais recente para a mais antiga. */
export const publications: readonly Publication[] = [
  {
    id: 'br2idge-wsdm-2027',
    authors: [
      'André Lima',
      'Davi Greco',
      'Lucas Eduardo Bernardes',
      'Messias Feres',
      'Nicola Ferro',
      'Marcos André Gonçalves',
      'Leonardo Rocha',
      'Felipe Viegas',
    ],
    title:
      'BR²IDGE: Benchmarking Recommendation and Retrieval Integration for Diverse and Generalized Evaluation',
    venue: {
      pt: 'Proceedings of the 20th ACM International Conference on Web Search and Data Mining (WSDM 2027), Hong Kong',
      en: 'Proceedings of the 20th ACM International Conference on Web Search and Data Mining (WSDM 2027), Hong Kong',
    },
    year: 2027,
    type: { pt: 'Artigo de demonstração', en: 'Demo paper' },
    link: {
      label: { pt: 'Código no GitHub', en: 'Code on GitHub' },
      href: 'https://github.com/BR2IDGE/BR2IDGE',
    },
  },
  {
    id: 'tudo-e-ranking-webmedia-2026',
    authors: [
      'André Lima',
      'Davi Greco',
      'Lucas Eduardo Bernardes',
      'Messias Feres',
      'Marcos André Gonçalves',
      'Leonardo Rocha',
      'Felipe Viegas',
    ],
    title: 'Tudo é Ranking! Adaptações Cruzadas entre Busca e Recomendação',
    venue: {
      pt: 'Anais do XXXII Simpósio Brasileiro de Sistemas Multimídia e Web (WebMedia 2026), Lavras, MG. SBC, p. 489–498',
      en: 'Proceedings of the 32nd Brazilian Symposium on Multimedia and the Web (WebMedia 2026), Lavras, Brazil. SBC, pp. 489–498',
    },
    year: 2026,
    type: { pt: 'Artigo', en: 'Paper' },
    link: {
      label: { pt: 'DOI 10.5753/webmedia.2026.30195', en: 'DOI 10.5753/webmedia.2026.30195' },
      href: 'https://doi.org/10.5753/webmedia.2026.30195',
    },
  },
];
