# Portfólio · Lucas Eduardo Bernardes

Site pessoal com currículo, experiência, projetos e publicações, em português e inglês,
com tema claro e escuro em verde-água. Feito com React 19, TypeScript e Vite, sem
biblioteca de componentes.

A página abre em tela cheia com a foto, o nome e os papéis sendo "digitados" um a um.
Na seção Sobre, os destaques da trajetória aparecem como resultados de busca
ranqueados, um aceno à pesquisa em sistemas de busca e de recomendação. Os projetos
ficam num carrossel acessível, cada um com uma ilustração própria.

## Como rodar

Requer Node 22.13 ou mais recente (recomendado: 22.18+ ou 24 LTS, que evitam avisos de
`npm install` de dependências indiretas).

```bash
npm install
npm run dev        # servidor de desenvolvimento em http://localhost:5173
```

| Comando              | O que faz                                                 |
| -------------------- | --------------------------------------------------------- |
| `npm run dev`        | Servidor local com recarga automática                     |
| `npm run build`      | Checa os tipos e gera o site estático em `dist/`          |
| `npm run preview`    | Serve o conteúdo de `dist/` para conferir antes de publicar |
| `npm test`           | Roda os testes uma vez (Vitest + Testing Library)         |
| `npm run test:watch` | Roda os testes a cada alteração                           |
| `npm run lint`       | Verifica o código com ESLint                              |

## Como editar o conteúdo

Todo o texto do site está em `src/data/`. Para atualizar o portfólio, quase sempre basta
mexer nesses arquivos; os componentes não precisam mudar.

| Arquivo                     | Conteúdo                                                     |
| --------------------------- | ------------------------------------------------------------ |
| `src/data/profile.ts`       | Nome, papéis, foto, resumo, e-mail, telefone, links e fatos  |
| `src/data/highlights.ts`    | Destaques em forma de busca (consulta e resultados)          |
| `src/data/experience.ts`    | Linha do tempo de experiência                                |
| `src/data/projects.ts`      | Projetos do carrossel, na ordem em que aparecem              |
| `src/data/publications.ts`  | Artigos publicados                                           |
| `src/data/skills.ts`        | Painéis de habilidades (tecnologias com logotipo e áreas)    |
| `src/data/navigation.ts`    | Ids das seções e itens do menu                               |
| `src/i18n/ui.ts`            | Textos da interface (botões, rótulos, legendas)              |
| `public/files/`             | Currículo em PDF oferecido para download                     |
| `public/images/`            | Foto do topo da página                                       |

Para trocar a foto, substitua `public/images/lucas-eduardo.jpg` (quadrada, de preferência
com 640 px ou mais) ou aponte `photo.src` em `profile.ts` para o novo arquivo.

Cada texto traduzível é um objeto `{ pt, en }`. Para algo igual nos dois idiomas (nomes
próprios, tecnologias), use `untranslated('...')`.

### Adicionar um projeto

1. Inclua um objeto em `projects` (`src/data/projects.ts`). A posição no array é a posição
   no carrossel.
2. Escolha um `visual` entre os tipos existentes: `app`, `website`, `crossTask` ou `pipeline`.
3. O endereço `#projetos/<id>` passa a abrir o novo projeto direto, útil para compartilhar.

### Adicionar uma habilidade

- Área ou prática (sem logotipo): `practice('Nome em português', 'English name')` no grupo
  desejado de `src/data/skills.ts`.
- Tecnologia com logotipo: `tech('Nome', 'chave')`. Se a chave for nova, inclua-a em
  `TechLogoName` (`src/types/content.ts`) e o desenho em `TECH_LOGOS`
  (`src/components/skills/techLogos.ts`), em geral importado do
  [simple-icons](https://simpleicons.org). O TypeScript acusa se faltar o desenho.

### Criar um novo tipo de ilustração

1. Acrescente a variante à união `ProjectVisual` em `src/types/content.ts`.
2. Crie o componente em `src/components/projects/visuals/`.
3. Registre-o em `VISUAL_REGISTRY` (`ProjectVisual.tsx`). O TypeScript acusa erro enquanto
   algum tipo da união estiver sem componente, então não há como esquecer este passo.

## Estrutura

```
src/
├── App.tsx              Composição da página: liga os dados aos componentes
├── main.tsx             Ponto de entrada: fontes, estilos globais e provedor de idioma
├── components/          Componentes visuais, cada um com seu CSS Module
│   ├── layout/          Cabeçalho, rodapé, seletor de idioma e seção genérica
│   ├── hero/            Topo da página: foto, nome e papéis digitados
│   ├── highlights/      Painel de destaques em forma de resultados de busca
│   ├── projects/        Carrossel, slide e ilustrações de cada projeto
│   └── ...              Sobre, experiência, publicações, habilidades e contato
├── data/                Conteúdo do site (texto, links, datas)
├── hooks/               Lógica reutilizável: carrossel, gesto de arrastar, digitação etc.
├── i18n/                Idioma ativo, detecção, persistência e textos da interface
├── theme/               Tema claro/escuro: detecção, persistência e provedor
├── styles/global.css    Tokens de design (cores, tipos, espaços) e estilos base
├── types/content.ts     Tipos de todo o conteúdo
├── utils/               Funções puras (realce de termos, datas, índices)
└── test/                Configuração e utilitários de teste
```

## Decisões de arquitetura

- **Dados separados da apresentação.** O conteúdo é tipado em `types/content.ts` e chega aos
  componentes por props; `App.tsx` é o único lugar que conhece os dois lados. Componentes
  podem ser testados com dados de exemplo e o conteúdo muda sem tocar em JSX.
- **Uma responsabilidade por módulo.** A lógica fica em hooks (`useCarousel`, `useSwipe`,
  `useHashSelection`, `useTypingCycle`...) e funções puras em `utils/`, todas testáveis
  isoladamente; os componentes só montam a interface.
- **Aberto para extensão.** As ilustrações dos projetos são escolhidas por um registro
  indexado pelo tipo (`VISUAL_REGISTRY`), em vez de um `switch` espalhado pelo código.
- **Idioma por contexto.** `LanguageProvider` guarda o idioma (lembrado entre visitas e,
  na primeira visita, deduzido do navegador) e atualiza o `lang` e o título do documento.
- **Tema por variáveis CSS.** As cores são tokens em `styles/global.css`, com um bloco
  para o tema claro e outro para o escuro (`[data-theme='dark']`). O `ThemeProvider`
  troca o atributo; um script curto no `index.html` aplica o tema antes da primeira
  pintura, evitando o "piscar" do tema errado. Na primeira visita vale a preferência do
  sistema; depois, a escolha do visitante.

## Acessibilidade

- Link para pular ao conteúdo, foco sempre visível e menu indicando a seção atual.
- Carrossel no padrão de abas do WAI-ARIA: setas, Home e End entre as abas; slides fora
  de vista ficam inertes; cada troca é anunciada a leitores de tela; nada troca sozinho.
- Animações desligadas para quem pede menos movimento no sistema (os papéis do topo
  ficam parados, e leitores de tela sempre recebem a frase completa).
- Interruptor de tema com papel de `switch`; cores com contraste AA nos dois temas.
- Links externos sinalizados como "abre em nova aba".
- Painéis de habilidades com `<details>` nativo: abrem e fecham pelo teclado e anunciam o
  estado; os logotipos são decorativos, pois o nome de cada tecnologia está escrito.

## Créditos

- Logotipos de tecnologias: [simple-icons](https://simpleicons.org) (CC0). Java e AWS, que
  saíram do simple-icons a pedido das marcas, vêm do [Devicon](https://devicon.dev) (MIT).
  As marcas pertencem aos seus donos.

## Publicação

O build usa caminhos relativos (`base: './'` em `vite.config.ts`), então o conteúdo de
`dist/` funciona em qualquer pasta, inclusive no GitHub Pages em
`https://<usuario>.github.io/<repositorio>/`.

1. `npm run build`
2. Publique a pasta `dist/`: no GitHub, em **Settings → Pages**, use a opção
   **GitHub Actions** com um workflow de site estático, ou envie `dist/` para a branch
   `gh-pages`. Netlify e Vercel também funcionam: comando `npm run build`, pasta `dist`.
