import { About } from './components/about/About';
import { Contact } from './components/contact/Contact';
import { ExperienceTimeline } from './components/experience/ExperienceTimeline';
import { Hero } from './components/hero/Hero';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Section } from './components/layout/Section';
import { ProjectsCarousel } from './components/projects/ProjectsCarousel';
import { Publications } from './components/publications/Publications';
import { Skills } from './components/skills/Skills';
import { experiences } from './data/experience';
import { careerHighlights } from './data/highlights';
import { SECTION_IDS, navItems, sectionHref } from './data/navigation';
import { profile, profileFacts } from './data/profile';
import { projects } from './data/projects';
import { publications } from './data/publications';
import { skillGroups } from './data/skills';
import { ui } from './i18n/ui';
import { useLanguage } from './i18n/useLanguage';

/** `id` do conteúdo principal, alvo do link "pular para o conteúdo". */
const MAIN_CONTENT_ID = 'conteudo';

/**
 * Raiz de composição: o único lugar que conhece ao mesmo tempo os dados
 * (`src/data`) e os componentes. Os componentes recebem tudo por props,
 * o que os mantém reutilizáveis e fáceis de testar com dados de exemplo.
 */
export function App() {
  const { t } = useLanguage();

  return (
    <>
      <Header brandName={profile.name} items={navItems} mainContentId={MAIN_CONTENT_ID} />

      <main id={MAIN_CONTENT_ID} tabIndex={-1}>
        <Hero
          profile={profile}
          projectsHref={sectionHref(SECTION_IDS.projects)}
          nextSectionHref={sectionHref(SECTION_IDS.about)}
        />
        <About
          id={SECTION_IDS.about}
          profile={profile}
          facts={profileFacts}
          highlights={careerHighlights}
        />
        <ExperienceTimeline id={SECTION_IDS.experience} experiences={experiences} />
        <Section
          id={SECTION_IDS.projects}
          title={t(ui.projects.title)}
          intro={t(ui.projects.intro)}
        >
          <ProjectsCarousel projects={projects} />
        </Section>
        <Publications
          id={SECTION_IDS.publications}
          publications={publications}
          ownerName={profile.name}
        />
        <Skills id={SECTION_IDS.skills} groups={skillGroups} />
        <Contact id={SECTION_IDS.contact} profile={profile} />
      </main>

      <Footer ownerName={profile.name} />
    </>
  );
}
