import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

/**
 * Configuração do Vite (build/dev server) e do Vitest (testes).
 *
 * `base: './'` gera caminhos relativos, então o build funciona tanto na raiz
 * de um domínio quanto em subpastas (ex.: GitHub Pages em /Portfolio/).
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  css: {
    modules: {
      // Nomes legíveis no dev facilitam a inspeção no navegador.
      generateScopedName: '[name]__[local]__[hash:base64:5]',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
