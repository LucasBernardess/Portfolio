import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { SkillGroup } from '../../types/content';
import { renderWithProviders } from '../../test/renderWithProviders';
import { Skills } from './Skills';

const groups: readonly SkillGroup[] = [
  {
    id: 'languages',
    title: { pt: 'Linguagens', en: 'Languages' },
    skills: [{ name: { pt: 'Python', en: 'Python' }, logo: 'python' }],
  },
  {
    id: 'practices',
    title: { pt: 'Áreas e práticas', en: 'Areas and practices' },
    skills: [{ name: { pt: 'Testes automatizados', en: 'Automated testing' } }],
  },
];

function panel(title: string): HTMLDetailsElement {
  const details = screen.getByRole('heading', { name: title }).closest('details');
  if (!details) throw new Error(`Painel "${title}" não encontrado`);
  return details;
}

describe('Skills', () => {
  it('mostra cada grupo num painel que começa aberto', () => {
    renderWithProviders(<Skills id="habilidades" groups={groups} />);

    expect(panel('Linguagens')).toHaveAttribute('open');
    expect(panel('Áreas e práticas')).toHaveAttribute('open');
    expect(screen.getByText('Python')).toBeVisible();
    expect(screen.getByText('Testes automatizados')).toBeVisible();
  });

  it('deixa o logotipo fora da leitura de tela, pois o nome já está escrito', () => {
    const { container } = renderWithProviders(<Skills id="habilidades" groups={groups} />);

    const logos = container.querySelectorAll('svg');
    expect(logos).toHaveLength(1);
    expect(logos[0]).toHaveAttribute('aria-hidden', 'true');
  });

  it('fecha e reabre o painel pelo cabeçalho', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Skills id="habilidades" groups={groups} />);

    await user.click(screen.getByRole('heading', { name: 'Linguagens' }));
    expect(panel('Linguagens')).not.toHaveAttribute('open');

    await user.click(screen.getByRole('heading', { name: 'Linguagens' }));
    expect(panel('Linguagens')).toHaveAttribute('open');
  });

  it('traduz títulos e áreas, mantendo o nome das tecnologias', () => {
    renderWithProviders(<Skills id="skills" groups={groups} />, { locale: 'en' });

    expect(screen.getByRole('heading', { name: 'Areas and practices' })).toBeInTheDocument();
    expect(screen.getByText('Automated testing')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
  });
});
