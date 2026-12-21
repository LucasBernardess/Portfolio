import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { projects } from '../../data/projects';
import { renderWithProviders } from '../../test/renderWithProviders';
import { ProjectsCarousel } from './ProjectsCarousel';

function renderCarousel() {
  return renderWithProviders(
    <section>
      <ProjectsCarousel projects={projects} />
    </section>,
  );
}

const selectedTab = () => screen.getByRole('tab', { selected: true });

/** Simula a troca do `#` do endereço, como ao clicar num link da página. */
function navigateToHash(hash: string) {
  act(() => {
    window.history.replaceState(null, '', `/${hash}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

describe('ProjectsCarousel', () => {
  it('lista os projetos na ordem definida e começa pelo primeiro', () => {
    renderCarousel();

    const titles = screen.getAllByRole('tab').map((tab) => tab.textContent);
    expect(titles).toEqual(['RayV', 'VitaLink', 'Tudo é Ranking!', 'BR²IDGE']);
    expect(selectedTab()).toHaveTextContent('RayV');
    expect(screen.getByText('1 de 4')).toBeInTheDocument();
  });

  it('deixa só o slide ativo acessível e só a aba ativa na ordem de tabulação', () => {
    renderCarousel();

    const panels = screen.getAllByRole('tabpanel');
    expect(panels.filter((panel) => !panel.hasAttribute('inert'))).toEqual([panels[0]]);

    const tabIndexes = screen.getAllByRole('tab').map((tab) => tab.tabIndex);
    expect(tabIndexes).toEqual([0, -1, -1, -1]);
  });

  it('avança e volta com os botões, dando a volta nas pontas, e atualiza o endereço', async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(screen.getByRole('button', { name: 'Projeto anterior' }));
    expect(selectedTab()).toHaveTextContent('BR²IDGE');
    expect(window.location.hash).toBe('#projetos/br2idge');

    await user.click(screen.getByRole('button', { name: 'Próximo projeto' }));
    expect(selectedTab()).toHaveTextContent('RayV');
    expect(window.location.hash).toBe('#projetos/rayv');
  });

  it('troca de projeto ao clicar numa aba', async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(screen.getByRole('tab', { name: 'Tudo é Ranking!' }));
    expect(selectedTab()).toHaveTextContent('Tudo é Ranking!');
    expect(screen.getByRole('heading', { level: 3, name: 'Tudo é Ranking!' })).toBeInTheDocument();
  });

  it('navega pelas abas com as setas, Home e End, levando o foco junto', async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.tab();
    expect(screen.getByRole('tab', { name: 'RayV' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(selectedTab()).toHaveTextContent('VitaLink');
    expect(selectedTab()).toHaveFocus();

    await user.keyboard('{End}');
    expect(selectedTab()).toHaveTextContent('BR²IDGE');

    await user.keyboard('{ArrowRight}');
    expect(selectedTab()).toHaveTextContent('RayV');

    await user.keyboard('{ArrowLeft}');
    expect(selectedTab()).toHaveTextContent('BR²IDGE');

    await user.keyboard('{Home}');
    expect(selectedTab()).toHaveTextContent('RayV');
    expect(selectedTab()).toHaveFocus();
  });

  it('anuncia o projeto atual para leitores de tela', async () => {
    const user = userEvent.setup();
    renderCarousel();
    expect(screen.getByText('1 de 4: RayV')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Próximo projeto' }));
    expect(screen.getByText('2 de 4: VitaLink')).toBeInTheDocument();
  });

  it('abre o projeto indicado no endereço ao carregar', () => {
    window.history.replaceState(null, '', '/#projetos/tudo-e-ranking');
    renderCarousel();
    expect(selectedTab()).toHaveTextContent('Tudo é Ranking!');
  });

  it('acompanha mudanças no endereço com a página aberta', () => {
    renderCarousel();

    navigateToHash('#projetos/vitalink');
    expect(selectedTab()).toHaveTextContent('VitaLink');

    navigateToHash('#projetos/nao-existe');
    expect(selectedTab()).toHaveTextContent('VitaLink');
  });
});
