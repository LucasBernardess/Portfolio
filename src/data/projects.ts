import type { Project } from '../types/content';
import { untranslated } from './untranslated';

/**
 * Projetos do carrossel, na ordem em que aparecem.
 *
 * Fontes: código do app RayV, site publicado da VitaLink, artigo do WebMedia
 * 2026 (DOI 10.5753/webmedia.2026.30195), repositório e artigo do BR²IDGE.
 */
export const projects: readonly Project[] = [
  {
    id: 'rayv',
    title: 'RayV',
    category: { pt: 'Aplicativo mobile', en: 'Mobile app' },
    context: {
      pt: 'Android e iOS, como cofundador e desenvolvedor',
      en: 'Android and iOS, as co-founder and developer',
    },
    summary: {
      pt: 'Plataforma de venda de ingressos para festas, shows e festivais. O público descobre eventos perto de si, compra por Pix, cartão ou boleto e entra no evento com o QR Code no celular.',
      en: 'Ticketing platform for parties, concerts and festivals. People discover events nearby, pay by Pix, card or boleto and get in with a QR code on their phone.',
    },
    highlightsHeading: { pt: 'O que foi feito', en: 'What we built' },
    highlights: {
      pt: [
        'Checkout com Pix, cartão e boleto, integrado ao Mercado Pago, e ingresso digital com QR Code.',
        'Leitor de QR Code pela câmera para validar ingressos na entrada do evento.',
        'Área do produtor com saldo, gestão de eventos e comissários que vendem ingressos.',
        'Recursos sociais: perfis, seguidores, notificações e conversas entre usuários.',
        'Back-end em Firebase e Node.js e publicação nas lojas com builds do Expo (EAS).',
      ],
      en: [
        'Checkout with Pix, card and boleto through Mercado Pago, and digital tickets with QR codes.',
        'Camera-based QR code reader to validate tickets at the event entrance.',
        'Producer area with balance, event management and commissioners who sell tickets.',
        'Social features: profiles, followers, notifications and user-to-user chat.',
        'Firebase and Node.js back end, and store releases with Expo builds (EAS).',
      ],
    },
    tags: untranslated(['React Native', 'Expo', 'JavaScript', 'Firebase', 'Node.js', 'Mercado Pago']),
    links: [{ label: { pt: 'Visitar rayv.com.br', en: 'Visit rayv.com.br' }, href: 'https://rayv.com.br/' }],
    visual: {
      kind: 'app',
      logoSrc: './projects/rayv-logo.png',
      logoAlt: { pt: 'Mascote do RayV, um macaco de óculos escuros', en: 'RayV mascot, a monkey wearing sunglasses' },
      ticketLabel: { pt: 'Ingresso', en: 'Ticket' },
    },
  },
  {
    id: 'vitalink',
    title: 'VitaLink',
    category: { pt: 'Site institucional', en: 'Company website' },
    context: {
      pt: 'Provedora de internet por fibra óptica em Conselheiro Lafaiete, MG',
      en: 'Fiber internet provider in Conselheiro Lafaiete, Brazil',
    },
    summary: {
      pt: 'Site da VitaLink, que apresenta os planos de 400 Mega a Ilimitado e leva o visitante da escolha do plano até a contratação pelo WhatsApp.',
      en: 'Website for VitaLink that presents plans from 400 Mbps to unlimited and takes visitors from choosing a plan to signing up on WhatsApp.',
    },
    highlightsHeading: { pt: 'O que foi feito', en: 'What I built' },
    highlights: {
      pt: [
        'Escolha de planos por cidade, com consulta de cobertura e contratação direta pelo WhatsApp.',
        'Páginas de início, quem somos e contato, com depoimentos de clientes e perguntas frequentes.',
        'SEO técnico com metadados Open Graph, dados estruturados schema.org e sitemap.',
        'Atalho para teste de velocidade e canais de atendimento sempre à mão.',
      ],
      en: [
        'Plan selection by city, with coverage lookup and direct sign-up on WhatsApp.',
        'Home, about and contact pages, with customer testimonials and an FAQ.',
        'Technical SEO with Open Graph metadata, schema.org structured data and a sitemap.',
        'Speed test shortcut and support channels always within reach.',
      ],
    },
    tags: untranslated(['React', 'JavaScript', 'CSS', 'SEO']),
    links: [{ label: { pt: 'Visitar o site', en: 'Visit the website' }, href: 'https://www.vitalinkcl.com/' }],
    visual: {
      kind: 'website',
      domain: 'vitalinkcl.com',
      headline: {
        pt: 'Internet rápida, estável e pronta para sua rotina.',
        en: 'Fast, stable internet ready for your routine.',
      },
      plans: {
        pt: ['400 Mega', '600 Mega', '800 Mega', 'Ilimitado'],
        en: ['400 Mbps', '600 Mbps', '800 Mbps', 'Unlimited'],
      },
      cta: { pt: 'Consultar cobertura', en: 'Check coverage' },
    },
  },
  {
    id: 'tudo-e-ranking',
    title: 'Tudo é Ranking!',
    category: { pt: 'Artigo científico', en: 'Research paper' },
    context: {
      pt: 'WebMedia 2026, Lavras, MG',
      en: 'WebMedia 2026, Lavras, Brazil',
    },
    summary: {
      pt: 'Busca e recomendação perseguem o mesmo objetivo: ordenar itens por relevância. O artigo investiga se algoritmos nativos de um paradigma funcionam no outro apenas adaptando a representação dos dados, sem mexer em suas arquiteturas.',
      en: 'Search and recommendation pursue the same goal: ordering items by relevance. The paper asks whether native algorithms from one paradigm work in the other just by adapting the data representation, without touching their architectures.',
    },
    highlightsHeading: { pt: 'Contribuições', en: 'Contributions' },
    highlights: {
      pt: [
        'Tag-Query: transforma o histórico de interações do usuário em uma consulta textual, para que modelos de recuperação façam recomendação.',
        'Query-as-User: transforma consultas de busca em perfis de pseudo-usuários, para que recomendadores ranqueiem documentos.',
        'Avaliação em vários conjuntos de dados contra baselines fortes de busca e de recomendação: as adaptações são competitivas e, em métricas específicas, superam os modelos nativos.',
        'Mostra que os dois paradigmas são mais interoperáveis do que se supõe, abrindo caminho para pipelines de ranking híbridos, leves e reutilizáveis.',
      ],
      en: [
        'Tag-Query: turns a user’s interaction history into a text query, so retrieval models can recommend.',
        'Query-as-User: turns search queries into pseudo-user profiles, so recommenders can rank documents.',
        'Evaluation on several datasets against strong search and recommendation baselines: the adaptations are competitive and beat native models on specific metrics.',
        'Shows the two paradigms are more interoperable than assumed, pointing to lightweight, reusable hybrid ranking pipelines.',
      ],
    },
    tags: {
      pt: ['Recuperação de informação', 'Sistemas de recomendação', 'Ranking'],
      en: ['Information retrieval', 'Recommender systems', 'Ranking'],
    },
    links: [
      {
        label: { pt: 'Ler o artigo (DOI)', en: 'Read the paper (DOI)' },
        href: 'https://doi.org/10.5753/webmedia.2026.30195',
      },
    ],
    visual: {
      kind: 'crossTask',
      search: { pt: 'Busca', en: 'Search' },
      recommendation: { pt: 'Recomendação', en: 'Recommendation' },
      historyLabel: { pt: 'Histórico do usuário', en: 'User history' },
      historyTags: {
        pt: ['ficção científica', 'espaço', 'robôs'],
        en: ['sci-fi', 'space', 'robots'],
      },
      toSearch: {
        name: 'Tag-Query',
        caption: { pt: 'histórico vira consulta', en: 'history becomes a query' },
      },
      toRecommendation: {
        name: 'Query-as-User',
        caption: { pt: 'consulta vira usuário', en: 'query becomes a user' },
      },
    },
  },
  {
    id: 'br2idge',
    title: 'BR²IDGE',
    category: { pt: 'Framework open-source', en: 'Open-source framework' },
    context: {
      pt: 'ACM WSDM 2027, trilha de demonstrações, Hong Kong',
      en: 'ACM WSDM 2027, demonstration track, Hong Kong',
    },
    summary: {
      pt: 'Infraestrutura para configurar, executar e avaliar sistemas de busca e de recomendação no mesmo fluxo experimental, de forma reprodutível. Com ela, algoritmos consagrados passam a operar fora da tarefa nativa sem mudar suas arquiteturas. O nome vem de Benchmarking Recommendation and Retrieval Integration for Diverse and Generalized Evaluation.',
      en: 'Infrastructure to configure, run and evaluate search and recommender systems in one experimental workflow, reproducibly. With it, established algorithms work outside their native task without architectural changes. The name stands for Benchmarking Recommendation and Retrieval Integration for Diverse and Generalized Evaluation.',
    },
    highlightsHeading: { pt: 'Contribuições', en: 'Contributions' },
    highlights: {
      pt: [
        'Configuração declarativa em JSON: perfis de dataset, de modelo e de experimento tornam cada execução rastreável e reutilizável.',
        'Dez modelos nativos integrados: BM25, Dense Retriever, Bi-Encoders, KNN-SPLADE e ColBERT na busca; LightFM, DeepFM, BERT4Rec, LightGCN e ItemKNN na recomendação.',
        'Quatro adaptações que preservam a arquitetura: Tag Query e Centroid Vector levam perfis para consultas; Query-as-User e Retrieval-as-User levam consultas para perfis.',
        'Avaliação padronizada com NDCG, Precision e Recall em vários cortes, testes estatísticos pareados (t de Student e Wilcoxon) e resultados exportáveis em CSV e LaTeX.',
        'Experimentos em MovieLens-25M, LastFM-360k, BEIR, MS MARCO/TREC DL19 e uma coleção híbrida da Amazon, com ablações que explicam quando a transferência funciona.',
      ],
      en: [
        'Declarative JSON configuration: dataset, model and experiment profiles make every run traceable and reusable.',
        'Ten native models built in: BM25, Dense Retriever, Bi-Encoders, KNN-SPLADE and ColBERT for search; LightFM, DeepFM, BERT4Rec, LightGCN and ItemKNN for recommendation.',
        'Four architecture-preserving adaptations: Tag Query and Centroid Vector map profiles to queries; Query-as-User and Retrieval-as-User map queries to profiles.',
        'Standardized evaluation with NDCG, Precision and Recall at several cutoffs, paired statistical tests (Student’s t and Wilcoxon) and results exported to CSV and LaTeX.',
        'Experiments on MovieLens-25M, LastFM-360k, BEIR, MS MARCO/TREC DL19 and an Amazon-derived hybrid collection, with ablations that explain when transfer works.',
      ],
    },
    tags: {
      pt: ['Python', 'Hugging Face', 'Reprodutibilidade', 'Recuperação de informação', 'Sistemas de recomendação'],
      en: ['Python', 'Hugging Face', 'Reproducibility', 'Information retrieval', 'Recommender systems'],
    },
    links: [
      {
        label: { pt: 'Ver o repositório no GitHub', en: 'View the repository on GitHub' },
        href: 'https://github.com/BR2IDGE/BR2IDGE',
      },
    ],
    visual: {
      kind: 'pipeline',
      fileName: 'experiment.json',
      // Etapas reais do pipeline, como aparecem no README do repositório
      stages: ['preprocess', 'features', 'train', 'index', 'eval'],
      search: { pt: 'Busca', en: 'Search' },
      recommendation: { pt: 'Recomendação', en: 'Recommendation' },
      metrics: ['NDCG@k', 'Precision@k', 'Recall@k'],
      metricsCaption: {
        pt: 'as mesmas métricas nas duas tarefas',
        en: 'the same metrics for both tasks',
      },
    },
  },
];
