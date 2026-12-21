import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { PROJECT_HASH_PREFIX } from './data/navigation';
import { LOCALE_STORAGE_KEY } from './i18n/detectLocale';
import { THEME_STORAGE_KEY } from './theme/detectTheme';
import { renderWithProviders } from './test/renderWithProviders';

describe('App', () => {
  it('mostra o nome e todas as seções do portfólio', () => {
    renderWithProviders(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Lucas Eduardo Bernardes' })).toBeInTheDocument();
    for (const title of ['Sobre', 'Experiência', 'Projetos', 'Publicações', 'Habilidades', 'Contato']) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    }
  });

  it('troca o idioma, lembra a escolha e atualiza o documento', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);

    await user.click(screen.getByRole('button', { name: 'Switch to English' }));

    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Switch to English' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Mudar para português' })).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
  });

  it('alterna entre os temas claro e escuro e lembra a escolha', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { theme: 'light' });

    const toggle = screen.getByRole('switch', { name: 'Modo escuro' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(document.documentElement.dataset.theme).toBe('light');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('não tem links internos quebrados', () => {
    const { container } = renderWithProviders(<App />);

    const internalLinks = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    expect(internalLinks.length).toBeGreaterThan(0);

    for (const link of internalLinks) {
      const href = link.getAttribute('href') ?? '';
      // `#projetos/<id>` aponta para um slide; os demais, para um elemento com aquele id.
      const targetId = href.startsWith(PROJECT_HASH_PREFIX)
        ? `slide-${href.slice(PROJECT_HASH_PREFIX.length)}`
        : href.slice(1);
      expect(document.getElementById(targetId), `alvo de ${href}`).not.toBeNull();
    }
  });

  it('abre links externos em nova aba sem expor a página de origem', () => {
    renderWithProviders(<App />);

    const externalLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('target') === '_blank');
    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
