import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { profile } from '../../data/profile';
import { renderWithProviders } from '../../test/renderWithProviders';
import { Hero } from './Hero';

function renderHero() {
  return renderWithProviders(<Hero profile={profile} projectsHref="#projetos" nextSectionHref="#sobre" />);
}

describe('Hero', () => {
  it('apresenta o nome, a foto e a atuação completa para leitores de tela', () => {
    renderHero();

    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Foto de Lucas Eduardo Bernardes' })).toHaveAttribute(
      'src',
      profile.photo.src,
    );
    // A animação de digitação é só visual; a frase inteira fica disponível.
    expect(screen.getByText(profile.role.pt)).toBeInTheDocument();
  });

  it('oferece as ações principais e os perfis', () => {
    renderHero();

    expect(screen.getByRole('link', { name: 'Ver projetos' })).toHaveAttribute('href', '#projetos');
    expect(screen.getByRole('link', { name: /Baixar currículo/ })).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: 'Ir para a seção Sobre' })).toHaveAttribute('href', '#sobre');

    const profiles = within(screen.getByRole('list', { name: 'Perfis e contato' }));
    expect(profiles.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', profile.githubUrl);
    expect(profiles.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', profile.linkedinUrl);
    expect(profiles.getByRole('link', { name: 'E-mail' })).toHaveAttribute('href', `mailto:${profile.email}`);
  });
});
