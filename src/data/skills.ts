import type { Skill, SkillGroup, TechLogoName } from '../types/content';
import { untranslated } from './untranslated';

/** Tecnologia: o nome é o mesmo nos dois idiomas e vem com logotipo. */
function tech(name: string, logo: TechLogoName): Skill {
  return { name: untranslated(name), logo };
}

/** Área ou prática: traduzida e sem logotipo. */
function practice(pt: string, en: string): Skill {
  return { name: { pt, en } };
}

/** Habilidades agrupadas em painéis, conforme o currículo e o LinkedIn. */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'languages',
    title: { pt: 'Linguagens', en: 'Languages' },
    skills: [
      tech('Python', 'python'),
      tech('Java', 'java'),
      tech('JavaScript', 'javascript'),
      tech('TypeScript', 'typescript'),
      tech('C', 'c'),
    ],
  },
  {
    id: 'frameworks',
    title: { pt: 'Frameworks e bibliotecas', en: 'Frameworks and libraries' },
    skills: [
      tech('React', 'react'),
      tech('React Native', 'react'),
      tech('Angular', 'angular'),
      tech('Expo', 'expo'),
      tech('Node.js', 'nodejs'),
      tech('Express', 'express'),
      tech('Spring', 'spring'),
    ],
  },
  {
    id: 'data',
    title: { pt: 'Dados e IA', en: 'Data and AI' },
    skills: [
      tech('pandas', 'pandas'),
      tech('NumPy', 'numpy'),
      tech('scikit-learn', 'scikitlearn'),
      tech('Hugging Face', 'huggingface'),
    ],
  },
  {
    id: 'databases',
    title: { pt: 'Bancos de dados', en: 'Databases' },
    skills: [
      tech('MySQL', 'mysql'),
      tech('PostgreSQL', 'postgresql'),
      tech('MongoDB', 'mongodb'),
      tech('Elasticsearch', 'elasticsearch'),
      tech('Firebase', 'firebase'),
    ],
  },
  {
    id: 'cloud',
    title: { pt: 'Nuvem e ferramentas', en: 'Cloud and tools' },
    skills: [tech('Google Cloud', 'googlecloud'), tech('AWS', 'aws'), tech('Docker', 'docker'), tech('Git', 'git')],
  },
  {
    id: 'practices',
    title: { pt: 'Áreas e práticas', en: 'Areas and practices' },
    skills: [
      practice('Ciência de dados', 'Data science'),
      practice('Machine learning', 'Machine learning'),
      practice('Sistemas de recomendação', 'Recommender systems'),
      practice('Recuperação de informação', 'Information retrieval'),
      practice('Desenvolvimento full stack', 'Full stack development'),
      practice('Desenvolvimento mobile', 'Mobile development'),
      practice('Testes automatizados', 'Automated testing'),
      practice('Scrum', 'Scrum'),
      practice('Kanban', 'Kanban'),
    ],
  },
];
