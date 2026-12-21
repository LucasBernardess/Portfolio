import type { Experience } from '../types/content';

/**
 * Experiências em ordem cronológica reversa (a mais recente primeiro).
 * Sem `end`, a experiência aparece como "atual".
 */
export const experiences: readonly Experience[] = [
  {
    id: 'sydle',
    role: { pt: 'Software Engineer Trainee', en: 'Software Engineer Trainee' },
    organization: 'SYDLE',
    start: '2025-08',
    description: {
      pt: 'Participo de projetos web na plataforma SYDLE ONE, da modelagem de dados e processos à implementação de funcionalidades, com testes automatizados, manutenção e suporte às soluções em produção. Trabalho com Java, JavaScript, Angular, Elasticsearch, MongoDB e AWS.',
      en: 'I work on web projects on the SYDLE ONE platform, from data and process modeling to feature development, with automated tests, maintenance and support for solutions in production. I work with Java, JavaScript, Angular, Elasticsearch, MongoDB and AWS.',
    },
  },
  {
    id: 'research',
    role: { pt: 'Pesquisador em Dados e IA', en: 'Data and AI Researcher' },
    organization: 'UFSJ',
    start: '2025-08',
    description: {
      pt: 'Pesquisa em Ciência de Dados e IA aplicada a sistemas de busca e de recomendação: análise e tratamento de dados, desenvolvimento e avaliação de modelos e uso de algoritmos e técnicas de recuperação de informação. Artigos aprovados no WebMedia 2026 e no ACM WSDM 2027.',
      en: 'Research in Data Science and AI applied to search and recommender systems: data analysis and processing, model development and evaluation, and information retrieval algorithms and techniques. Papers accepted at WebMedia 2026 and ACM WSDM 2027.',
    },
  },
  {
    id: 'faped',
    role: { pt: 'Pesquisador', en: 'Researcher' },
    organization: 'FAPED',
    start: '2024-11',
    end: '2025-08',
    description: {
      pt: 'Desenvolvi soluções tecnológicas para a indústria metalúrgica em parceria entre a UFSJ e a AMG Brasil S.A., com foco na modernização de processos com recursos do GCP, ganho de eficiência e integração de tecnologias da Indústria 4.0.',
      en: 'Developed technology solutions for the metallurgical industry through a partnership between UFSJ and AMG Brasil S.A., focused on modernizing processes with GCP resources, improving efficiency and integrating Industry 4.0 technologies.',
    },
  },
  {
    id: 'rayv',
    role: { pt: 'Cofundador e Desenvolvedor', en: 'Co-founder and Developer' },
    organization: 'RayV',
    start: '2024-01',
    description: {
      pt: 'Cofundei a startup de venda de ingressos e lidero o desenvolvimento técnico do app para Android e iOS, feito em React Native com Expo, Firebase e Node.js. Construí o checkout com Pix, cartão e boleto, a validação de ingressos por QR Code e a rede social interna, e participo do design do produto no Figma e do planejamento no Trello.',
      en: 'Co-founded the ticketing startup and lead technical development of its Android and iOS app, built with React Native, Expo, Firebase and Node.js. Built checkout with Pix, card and boleto, QR code ticket validation and the in-app social network, and take part in product design in Figma and planning in Trello.',
    },
  },
  {
    id: 'data-structures-ta',
    role: { pt: 'Monitor de Estrutura de Dados', en: 'Data Structures Teaching Assistant' },
    organization: 'UFSJ',
    start: '2023-08',
    end: '2023-12',
    description: {
      pt: 'Acompanhei mais de 50 alunos da disciplina em análise de complexidade, estruturas de dados avançadas, algoritmos de ordenação e de pesquisa em memória e programação em C, com apoio nos trabalhos práticos.',
      en: 'Supported over 50 students in complexity analysis, advanced data structures, sorting and in-memory search algorithms and C programming, including help with the programming assignments.',
    },
  },
  {
    id: 'codefico',
    role: { pt: 'Tutor de Programação', en: 'Programming Tutor' },
    organization: 'Codefico',
    start: '2023-06',
    end: '2024-02',
    description: {
      pt: 'Auxiliei mais de 200 alunos em introdução à programação, engenharia de software, redes, sistemas operacionais e desenvolvimento full stack.',
      en: 'Supported over 200 students in introductory programming, software engineering, computer networks, operating systems and full stack development.',
    },
  },
];
