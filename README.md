<p align="center">
  <img src="public/favicon.svg" width="72" alt="OpenPheme">
</p>

<h1 align="center">OpenPheme</h1>

<p align="center">
  <em>Global news. Open. Transparent.</em>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1734B8.svg" alt="MIT License"></a>
  <a href="https://www.gdeltproject.org/"><img src="https://img.shields.io/badge/powered%20by-GDELT-E63946.svg" alt="Powered by GDELT"></a>
  <a href="https://claude.com/claude-code"><img src="https://img.shields.io/badge/built%20with-Claude%20Code-D97757.svg" alt="Built with Claude Code"></a>
</p>

<p align="center">
  <a href="https://open-pheme.vercel.app"><b>Demo</b></a> ·
  <a href="ROADMAP.md">Roadmap</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a>
</p>

---

OpenPheme is an open-source news reader for the [GDELT Project](https://www.gdeltproject.org/).
It searches 250,000+ news sources worldwide in real time and shows the results without
tracking, cookies, or algorithmic ranking in between. Every headline links straight to
the original source.

Named after Pheme, the Greek goddess of rumour and news.

## Features

- Full-text search over the [GDELT 2.1 Doc API](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/)
- Filters for language, country, sort order, and source (DE quality press, international, custom domain list)
- Topic routes with URL hashes (`#/topic/climate`, `#/topic/tech`, …)
- Stocks tab with watchlist, interactive chart, and GDELT market news for the active ticker
- Volume and tone indicators per query (`timelinevol` + `timelinetone`)
- Keyboard shortcuts: `/` focuses search, `g h` home, `g s` stocks, `Esc` clears
- 5 UI languages — DE / EN / FR / ES / JA
- IndexedDB cache survives page reloads; hover prefetch makes likely clicks instant

## Quickstart

```bash
git clone <repository-url>
cd openpheme
npm install
npm run dev          # localhost:5173
```

The production build requires **Node 18, 20, or 22** — Vite + Rollup currently hang
on Node 23+ during the transform phase. `.nvmrc` pins Node 22:

```bash
nvm use
npm run build
npm run preview      # localhost:4173 — much faster than the dev server
```

## Stack

React 18 · Vite 6 · Tailwind CSS 3 · Axios · Lucide React.
No backend, no TypeScript, no external router. What runs in the browser is those
five packages plus the GDELT API.

## Architecture

```
src/
├── components/   UI building blocks (Header, SearchBar, ArticleCard, FilterBar …)
├── screens/      HomeScreen · ResultsScreen · StocksScreen (lazy)
├── hooks/        useGdelt · useTimeline · useToneSummary · useDebounce · useKeyboard
├── services/     gdelt.js — API client + cache · idbCache.js — IndexedDB persistence
├── i18n/         translations.js · LangProvider.jsx
└── router/       useHashRoute.js
```

## Contributing

Issues and PRs welcome. Please skim [CONTRIBUTING.md](CONTRIBUTING.md) and the
[roadmap](ROADMAP.md) first. Security issues should go through
[SECURITY.md](SECURITY.md), not as public issues.

CI runs lint + build on every PR (Node 22). Dependabot only proposes minor and
patch updates; major bumps are done manually.

## Acknowledgements

OpenPheme started as an experiment in how far you can get with an AI pair-programming
partner and an AI design tool:

- **[Claude Code](https://claude.com/claude-code)** was the dev partner — from Vite
  bootstrapping through GDELT integration to IndexedDB caching and the CI pipeline.
- **[Claude Design](https://claude.com/product/claude-design)** was the prototyping
  environment — the entire Bauhaus-editorial look was iterated there (two design
  bundles) and then ported to React + Tailwind. The Pheme mark (folders + herald
  trumpet) came from there as well.

> This work uses data from The GDELT Project™
> ([gdeltproject.org](https://www.gdeltproject.org/)). GDELT data is freely usable
> with attribution; article links lead directly to the original sources.

## License

[MIT](LICENSE).
