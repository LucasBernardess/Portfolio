import type { Profile, ProfileFact } from '../types/content';

/**
 * Dados pessoais e de contato, baseados no currículo.
 * Para alterar e-mail, telefone ou redes, edite somente este arquivo.
 */
export const profile: Profile = {
  name: 'Lucas Eduardo Bernardes',
  role: {
    pt: 'Engenheiro de software e pesquisador em sistemas de busca e de recomendação.',
    en: 'Software engineer and researcher in search and recommender systems.',
  },
  roles: {
    pt: ['Engenheiro de software', 'Pesquisador em dados e IA', 'Desenvolvedor web e mobile'],
    en: ['Software engineer', 'Data and AI researcher', 'Web and mobile developer'],
  },
  introduction: {
    pt: 'Bacharel em Ciência da Computação pela UFSJ. Desenvolvo soluções web na SYDLE e pesquiso como modelos de ranking feitos para a busca também podem recomendar, e vice-versa.',
    en: 'Computer Science graduate from UFSJ. I build web solutions at SYDLE and research how ranking models built for search can also recommend, and vice versa.',
  },
  photo: {
    src: './images/lucas-eduardo.jpg',
    alt: { pt: 'Foto de Lucas Eduardo Bernardes', en: 'Photo of Lucas Eduardo Bernardes' },
  },
  location: {
    pt: 'São João del-Rei, MG',
    en: 'São João del-Rei, Brazil',
  },
  summary: {
    pt: [
      'Sou bacharel em Ciência da Computação pela Universidade Federal de São João del-Rei (UFSJ) e atuo em duas frentes que se complementam: a engenharia de software, construindo produtos usados no dia a dia, e a pesquisa em Ciência de Dados e IA, com foco em sistemas de busca e de recomendação.',
      'No desenvolvimento, sou Software Engineer Trainee na SYDLE e participo de projetos web na plataforma SYDLE ONE: modelo dados e processos, implemento funcionalidades, escrevo testes automatizados e cuido da manutenção e do suporte das soluções em produção, com Java, JavaScript, Angular, Elasticsearch, MongoDB e AWS.',
      'Fora da SYDLE, sou cofundador do RayV, startup de venda de ingressos em que lidero o desenvolvimento do app para Android e iOS, em React Native com Expo, Firebase e Node.js, do checkout com Pix, cartão e boleto à validação de ingressos por QR Code. Também desenvolvi o site da VitaLink, provedora de internet, com SEO técnico e contratação pelo WhatsApp, e criei na FAPED soluções em GCP para modernizar processos da indústria metalúrgica.',
      'Na pesquisa, investigo se algoritmos de busca funcionam como recomendadores, e vice-versa, apenas adaptando a representação dos dados. O trabalho rendeu um artigo no WebMedia 2026 e o BR²IDGE, framework open-source aceito na trilha de demonstrações do ACM WSDM 2027.',
      'Também gosto de ensinar: fui monitor de Estrutura de Dados na UFSJ e tutor de programação na Codefico. Sou organizado e colaborativo, aprendo novas tecnologias com facilidade e procuro projetos que gerem progresso tecnológico e impacto real.',
    ],
    en: [
      'I hold a Bachelor of Computer Science from the Federal University of São João del-Rei (UFSJ) and work on two fronts that feed each other: software engineering, building products people use every day, and research in Data Science and AI, focused on search and recommender systems.',
      'As a developer, I am a Software Engineer Trainee at SYDLE, working on web projects on the SYDLE ONE platform: I model data and processes, build features, write automated tests and handle maintenance and support for solutions in production, using Java, JavaScript, Angular, Elasticsearch, MongoDB and AWS.',
      'Outside SYDLE, I co-founded RayV, a ticketing startup where I lead development of the Android and iOS app, built with React Native, Expo, Firebase and Node.js, from checkout with Pix, card and boleto to QR code ticket validation. I also built the website for VitaLink, an internet provider, with technical SEO and sign-up over WhatsApp, and at FAPED I built GCP-based solutions to modernize processes in the metallurgical industry.',
      'In research, I study whether search algorithms can work as recommenders, and vice versa, just by adapting how the data is represented. This work led to a paper at WebMedia 2026 and to BR²IDGE, an open-source framework accepted at the ACM WSDM 2027 demo track.',
      'I also enjoy teaching: I was a Data Structures teaching assistant at UFSJ and a programming tutor at Codefico. I am organized and collaborative, pick up new technologies quickly and look for projects that drive technological progress and real impact.',
    ],
  },
  email: 'lucasbernardesdepaula@gmail.com',
  phoneDisplay: '+55 (31) 99876-7953',
  phoneDigits: '5531998767953',
  linkedinUrl: 'https://www.linkedin.com/in/lucas-eduardo-bernardes-5615b7256',
  githubUrl: 'https://github.com/LucasBernardess',
  resumePath: './files/curriculo-lucas-eduardo.pdf',
};

/** Fatos rápidos exibidos ao lado do texto "Sobre". */
export const profileFacts: readonly ProfileFact[] = [
  {
    label: { pt: 'Formação', en: 'Education' },
    value: {
      pt: 'Bacharelado em Ciência da Computação, UFSJ (2022–2026)',
      en: 'B.Sc. in Computer Science, UFSJ (2022–2026)',
    },
  },
  {
    label: { pt: 'Foco de pesquisa', en: 'Research focus' },
    value: {
      pt: 'Recuperação de informação e sistemas de recomendação',
      en: 'Information retrieval and recommender systems',
    },
  },
  {
    label: { pt: 'Idiomas', en: 'Languages' },
    value: { pt: 'Português e inglês', en: 'Portuguese and English' },
  },
  {
    label: { pt: 'Localização', en: 'Location' },
    value: { pt: 'São João del-Rei, MG', en: 'São João del-Rei, Brazil' },
  },
];
