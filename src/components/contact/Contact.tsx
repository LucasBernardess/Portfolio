import type { Profile } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { Section } from '../layout/Section';
import { ExternalLink } from '../ui/ExternalLink';
import { Icon, type IconName } from '../ui/Icon';
import styles from './Contact.module.css';

interface ContactProps {
  readonly id: string;
  readonly profile: Profile;
}

/** Um canal de contato: ícone, rótulo e o link em si. */
interface ContactChannel {
  readonly icon: IconName;
  readonly label: string;
  readonly text: string;
  readonly href: string;
  readonly external: boolean;
}

/** Canais de contato com e-mail em destaque e os demais em lista. */
export function Contact({ id, profile }: ContactProps) {
  const { t } = useLanguage();

  const channels: readonly ContactChannel[] = [
    {
      icon: 'linkedin',
      label: t(ui.contact.linkedin),
      text: profile.name,
      href: profile.linkedinUrl,
      external: true,
    },
    {
      icon: 'github',
      label: t(ui.contact.github),
      // Exibe só o usuário: https://github.com/usuario → usuario
      text: new URL(profile.githubUrl).pathname.slice(1),
      href: profile.githubUrl,
      external: true,
    },
    {
      icon: 'phone',
      label: t(ui.contact.phone),
      text: profile.phoneDisplay,
      href: `https://wa.me/${profile.phoneDigits}`,
      external: true,
    },
    {
      icon: 'download',
      label: t(ui.contact.resume),
      text: t(ui.contact.resumeAction),
      href: profile.resumePath,
      external: false,
    },
  ];

  return (
    <Section id={id} title={t(ui.contact.title)} intro={t(ui.contact.intro)}>
      <p className={styles.emailLabel}>{t(ui.contact.email)}</p>
      <a href={`mailto:${profile.email}`} className={styles.email}>
        {profile.email}
      </a>

      <ul role="list" className={styles.channels}>
        {channels.map((channel) => (
          <li key={channel.icon} className={styles.channel}>
            <Icon name={channel.icon} size={22} className={styles.channelIcon} />
            <span className={styles.channelLabel}>{channel.label}</span>
            {channel.external ? (
              <ExternalLink href={channel.href} className={styles.channelLink}>
                {channel.text}
              </ExternalLink>
            ) : (
              <a href={channel.href} download className={styles.channelLink}>
                {channel.text}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
