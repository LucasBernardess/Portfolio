import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Project } from '../../types/content';
import { PROJECT_HASH_PREFIX, projectHref } from '../../data/navigation';
import { useCarousel } from '../../hooks/useCarousel';
import { useElementHeight } from '../../hooks/useElementHeight';
import { useHashSelection } from '../../hooks/useHashSelection';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useSwipe } from '../../hooks/useSwipe';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { cx } from '../../utils/cx';
import { revealHorizontally } from '../../utils/revealHorizontally';
import { wrapIndex } from '../../utils/wrapIndex';
import { Icon } from '../ui/Icon';
import { ProjectSlide } from './ProjectSlide';
import styles from './ProjectsCarousel.module.css';

/** Folga, em pixels, entre a aba ativa e a borda da lista quando ela rola. */
const TAB_SCROLL_MARGIN = 16;

interface ProjectsCarouselProps {
  readonly projects: readonly Project[];
}

/**
 * Carrossel acessível de projetos (padrão de carrossel com abas do WAI-ARIA):
 * - abas com o nome de cada projeto, navegáveis pelas setas do teclado;
 * - botões de anterior e próximo, com volta circular;
 * - gesto de arrastar em telas de toque;
 * - endereço `#projetos/<id>` para abrir ou compartilhar um projeto;
 * - slides fora de vista ficam inertes (fora do foco e dos leitores de tela).
 * Não há troca automática: o visitante controla o ritmo.
 */
export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { activeIndex, goTo } = useCarousel(projects.length);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // A janela acompanha a altura do slide ativo, evitando um vão embaixo dos
  // projetos com menos texto. O slide é guardado em estado (via ref de callback)
  // para que a medição recomece sempre que o slide ativo mudar.
  const [activeSlide, setActiveSlide] = useState<HTMLDivElement | null>(null);
  const activeSlideHeight = useElementHeight(activeSlide);

  const total = projects.length;
  const activeProject = projects[activeIndex];

  /** Mostra um projeto e atualiza o endereço, sem criar entrada no histórico. */
  function showProject(index: number) {
    const target = wrapIndex(index, total);
    goTo(target);
    const project = projects[target];
    if (project) window.history.replaceState(null, '', projectHref(project.id));
  }

  // Abre o projeto pedido no endereço (ex.: links do hero) e rola até a seção.
  useHashSelection(PROJECT_HASH_PREFIX, (projectId) => {
    const index = projects.findIndex((project) => project.id === projectId);
    if (index === -1) return;
    goTo(index);
    rootRef.current?.closest('section')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  });

  // Em telas estreitas a lista de abas rola na horizontal: mantém a aba
  // ativa à vista, seja qual for a origem da troca (clique, seta, gesto, link).
  useEffect(() => {
    const tabList = tabListRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (tabList && activeTab) revealHorizontally(tabList, activeTab, TAB_SCROLL_MARGIN);
  }, [activeIndex]);

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => showProject(activeIndex + 1),
    onSwipeRight: () => showProject(activeIndex - 1),
  });

  /** Setas, Home e End movem o foco entre as abas e já mostram o projeto. */
  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keyToIndex: Record<string, number> = {
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: total - 1,
    };
    const requested = keyToIndex[event.key];
    if (requested === undefined) return;

    event.preventDefault();
    const target = wrapIndex(requested, total);
    showProject(target);
    tabRefs.current[target]?.focus();
  }

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={t(ui.projects.carouselLabel)}
      className={styles.carousel}
    >
      <div className={styles.controls}>
        <div
          ref={tabListRef}
          role="tablist"
          aria-label={t(ui.projects.tabsLabel)}
          className={styles.tabs}
          onKeyDown={handleTabKeyDown}
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`aba-${project.id}`}
                aria-selected={isActive}
                aria-controls={`slide-${project.id}`}
                tabIndex={isActive ? 0 : -1}
                className={cx(styles.tab, isActive && styles.tabActive)}
                onClick={() => showProject(index)}
              >
                {project.title}
              </button>
            );
          })}
        </div>

        <div className={styles.stepper}>
          <button
            type="button"
            className={styles.stepButton}
            aria-label={t(ui.projects.previous)}
            onClick={() => showProject(activeIndex - 1)}
          >
            <Icon name="arrowLeft" />
          </button>
          <span className={styles.counter} aria-hidden="true">
            {t(ui.projects.counter)(activeIndex + 1, total)}
          </span>
          <button
            type="button"
            className={styles.stepButton}
            aria-label={t(ui.projects.next)}
            onClick={() => showProject(activeIndex + 1)}
          >
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>

      {/* Anuncia o projeto atual para leitores de tela após cada troca. */}
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {activeProject && t(ui.projects.slideLabel)(activeIndex + 1, total, activeProject.title)}
      </p>

      <div
        className={styles.viewport}
        style={{ height: activeSlideHeight }}
        {...swipeHandlers}
      >
        <div
          className={styles.track}
          style={{ transform: `translateX(${-activeIndex * 100}%)` }}
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              id={`slide-${project.id}`}
              role="tabpanel"
              aria-roledescription="slide"
              aria-label={t(ui.projects.slideLabel)(index + 1, total, project.title)}
              inert={index !== activeIndex}
              ref={index === activeIndex ? setActiveSlide : undefined}
              className={styles.slide}
            >
              <ProjectSlide project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
