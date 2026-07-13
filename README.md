# Sirio Neto — Portfolio

Portfolio one-page de [Sirio Neto](https://github.com/sirioneto-bling), engenheiro de software sênior. Site publicado em **[sirioneto.dev](https://sirioneto.dev)** via GitHub Pages e domínio customizado.

Stack: **Vue 3**, **Vite**, **Pinia**, **vue-i18n**, **PrimeIcons**, **Vitest**.

## Getting Started

Pré-requisito: **Node.js 20+**.

```sh
npm install
npm run dev
```

App local em `http://127.0.0.1:5173` (porta padrão do Vite).

Build de produção local:

```sh
npm run build
npm run preview
```

## Arquitetura

SPA sem router: `main.ts` monta `App.vue`, que empilha shell (nav + progress) e sete seções.

```mermaid
flowchart TD
  indexHtml[index.html] --> mainTs[main.ts]
  mainTs --> appVue[App.vue]
  appVue --> shell[ScrollProgress + AppNavBar]
  appVue --> sections[Hero About Experience Skills Github Education Contact]
  sections --> composables[composables]
  sections --> stores[theme + lang]
  sections --> data[data + i18n]
```

| Pasta | Papel |
|-------|--------|
| `src/components/` | Shell (`AppNavBar`, `ScrollProgress`) e seções da página |
| `src/composables/` | Typing do hero, partículas, GitHub API/mock, animações de scroll |
| `src/stores/` | Tema claro/escuro e idioma (pt/en) |
| `src/data/` | Conteúdo estático: roles, skills, frases, mock do GitHub |
| `src/i18n/` | Catálogos `pt` / `en` |
| `src/styles/` | Tokens de design e layout (`portfolio.css`) |
| `tests/` | Unitários Vitest + helper de mount (Pinia + i18n) |

## Libs e frameworks

| Lib | Objetivo no projeto |
|-----|---------------------|
| **Vue 3** | UI reativa e composição das seções |
| **Vite** | Dev server, HMR e bundling de produção |
| **Pinia** | Estado global de tema e idioma |
| **vue-i18n** | Textos PT/EN sincronizados com a store de idioma |
| **PrimeIcons** | Ícones (`pi-*`) na nav, hero, skills, contact etc. |
| **Vitest** + **Vue Test Utils** + **jsdom** | Testes unitários e coverage |
| **vue-tsc** | Type-check no build e no CI |
| **ESLint** + **Prettier** | Lint e formatação |

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Type-check + build + `404.html` (fallback SPA) |
| `npm run preview` | Preview do `dist` |
| `npm run test:unit` | Vitest (watch) |
| `npm run test:coverage` | Vitest + coverage (CI) |
| `npm run lint` | ESLint |
| `npm run type-check` | `vue-tsc --noEmit` |

## CI/CD

```mermaid
flowchart LR
  push[push/PR] --> ci[CI]
  ci --> lint[lint + npm audit]
  ci --> cov[test:coverage]
  lint --> sonar[SonarCloud]
  cov --> sonar
  sonar --> build[vite build artifact]
  build -->|main + success| cd[CD deploy-pages]
  cd --> pages[GitHub Pages / sirioneto.dev]
```

- **CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)): lint + `npm audit` → testes com coverage → SonarCloud → `npm run build` e artifact `dist`.
- **CD** ([`.github/workflows/cd.yml`](.github/workflows/cd.yml)): após CI **sucesso** em `main`, baixa o artifact, publica com `deploy-pages`.
- Vite usa `base: './'` (assets relativos, compatível com GitHub Pages).

Live: **https://sirioneto.dev**
