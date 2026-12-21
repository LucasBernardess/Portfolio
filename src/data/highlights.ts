import type { RankedSearch } from '../types/content';
import { SECTION_IDS, projectHref, sectionHref } from './navigation';

/**
 * Destaques da trajetória em forma de página de resultados: a consulta é o
 * subtítulo do currículo ("Desenvolvimento e Pesquisa") e cada resultado leva
 * à seção certa, ordenado por relevância.
 */
export const careerHighlights: RankedSearch = {
  query: {
    pt: 'desenvolvimento e pesquisa',
    en: 'development and research',
  },
  highlightStems: {
    pt: ['desenvolv', 'pesquis'],
    en: ['develop', 'research'],
  },
  results: [
    {
      id: 'sydle',
      path: { pt: ['experiência', 'sydle'], en: ['experience', 'sydle'] },
      title: {
        pt: 'Software Engineer Trainee na SYDLE',
        en: 'Software Engineer Trainee at SYDLE',
      },
      snippet: {
        pt: 'Projetos web na plataforma SYDLE ONE: modelagem, desenvolvimento de funcionalidades, testes automatizados, manutenção e suporte.',
        en: 'Web projects on the SYDLE ONE platform: modeling, feature development, automated tests, maintenance and support.',
      },
      score: 0.97,
      href: sectionHref(SECTION_IDS.experience),
    },
    {
      id: 'research',
      path: { pt: ['experiência', 'pesquisa'], en: ['experience', 'research'] },
      title: {
        pt: 'Pesquisador em Dados e IA',
        en: 'Data and AI Researcher',
      },
      snippet: {
        pt: 'Pesquisa em ciência de dados e IA aplicada a sistemas de busca e de recomendação, com artigos no WebMedia 2026 e no ACM WSDM 2027.',
        en: 'Research in data science and AI applied to search and recommender systems, with papers at WebMedia 2026 and ACM WSDM 2027.',
      },
      score: 0.94,
      href: sectionHref(SECTION_IDS.experience),
    },
    {
      id: 'br2idge',
      path: { pt: ['projetos', 'br2idge'], en: ['projects', 'br2idge'] },
      title: {
        pt: 'BR²IDGE no ACM WSDM 2027',
        en: 'BR²IDGE at ACM WSDM 2027',
      },
      snippet: {
        pt: 'Framework open-source para pesquisa reprodutível que une o desenvolvimento e a avaliação de modelos de busca e de recomendação.',
        en: 'Open-source framework for reproducible research that brings the development and evaluation of search and recommendation models into one pipeline.',
      },
      score: 0.91,
      href: projectHref('br2idge'),
    },
    {
      id: 'rayv',
      path: { pt: ['projetos', 'rayv'], en: ['projects', 'rayv'] },
      title: {
        pt: 'Cofundador do RayV, app de ingressos',
        en: 'Co-founder of RayV, a ticketing app',
      },
      snippet: {
        pt: 'Lidero o desenvolvimento do app React Native para Android e iOS: descoberta de eventos, checkout com Pix, cartão e boleto e ingresso com QR Code.',
        en: 'I lead development of the React Native app for Android and iOS: event discovery, checkout with Pix, card and boleto, and QR code tickets.',
      },
      score: 0.88,
      href: projectHref('rayv'),
    },
    {
      id: 'ufsj',
      path: { pt: ['formação', 'ufsj'], en: ['education', 'ufsj'] },
      title: {
        pt: 'Ciência da Computação na UFSJ',
        en: 'Computer Science at UFSJ',
      },
      snippet: {
        pt: 'Bacharelado na Universidade Federal de São João del-Rei, de 2022 a 2026, entre o desenvolvimento de software e a pesquisa em dados e IA.',
        en: "Bachelor's degree at the Federal University of São João del-Rei, 2022 to 2026, spanning software development and research in data and AI.",
      },
      score: 0.84,
      href: sectionHref(SECTION_IDS.about),
    },
  ],
};
