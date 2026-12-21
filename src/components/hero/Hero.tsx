import type { Profile } from '../../types/content';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useTypingCycle } from '../../hooks/useTypingCycle';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { ExternalLink } from '../ui/ExternalLink';
import { Icon, type IconName } from '../ui/Icon';
import styles from './Hero.module.css';

interface HeroProps {
  readonly profile: Profile;
  /** Âncora da seção de projetos, destino do botão principal. */
  readonly projectsHref: string;
  /** Âncora da seção seguinte, destino da seta no rodapé do hero. */
  readonly nextSectionHref: string;
}

/** Perfil externo mostrado como ícone no hero. */
interface ProfileLink {
  readonly icon: IconName;
  readonly label: string;
  readonly href: string;
}

/**
 * Abertura da página: nome, papéis "digitados" em sequência, apresentação,
 * chamadas para ação, perfis e a foto. Ocupa a altura da tela.
 */
export function Hero({ profile, projectsHref, nextSectionHref }: HeroProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const typedRole = useTypingCycle(t(profile.roles), { enabled: !prefersReducedMotion });

  const profileLinks: readonly ProfileLink[] = [
    { icon: 'github', label: t(ui.contact.github), href: profile.githubUrl },
    { icon: 'linkedin', label: t(ui.contact.linkedin), href: profile.linkedinUrl },
  ];

  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <h1 id="inicio-titulo" className={styles.name}>
            {profile.name}
          </h1>

          <p className={styles.role}>
            {/* Leitores de tela recebem a frase completa; a animação é só visual. */}
            <span className="visually-hidden">{t(profile.role)}</span>
            <span aria-hidden="true">
              {typedRole}
              <span className={styles.caret} />
            </span>
          </p>

          <p className={styles.introduction}>{t(profile.introduction)}</p>

          <div className={styles.actions}>
            <a href={projectsHref} className={styles.primaryAction}>
              {t(ui.hero.viewProjects)}
            </a>
            <a href={profile.resumePath} download className={styles.secondaryAction}>
              <Icon name="download" size={18} />
              {t(ui.hero.downloadResume)}
            </a>
          </div>

          <ul role="list" aria-label={t(ui.hero.profilesLabel)} className={styles.profiles}>
            {profileLinks.map((link) => (
              <li key={link.icon}>
                <ExternalLink href={link.href} className={styles.profileLink}>
                  <Icon name={link.icon} size={22} />
                  <span className="visually-hidden">{link.label}</span>
                </ExternalLink>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className={styles.profileLink}>
                <Icon name="mail" size={22} />
                <span className="visually-hidden">{t(ui.contact.email)}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.portrait}>
          <img
            src={profile.photo.src}
            alt={t(profile.photo.alt)}
            width={400}
            height={400}
            fetchPriority="high"
            className={styles.photo}
          />
        </div>
      </div>

      <a href={nextSectionHref} className={styles.scrollCue}>
        <Icon name="chevronDown" size={26} />
        <span className="visually-hidden">{t(ui.hero.scrollCue)}</span>
      </a>
    </section>
  );
}
