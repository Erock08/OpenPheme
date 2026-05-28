<p align="center">
  <img src="public/favicon.svg" width="72" alt="OpenPheme">
</p>

<h1 align="center">OpenPheme</h1>

<p align="center">
  <em>Globale Nachrichten. Offen. Transparent.</em>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1734B8.svg" alt="MIT License"></a>
  <a href="https://www.gdeltproject.org/"><img src="https://img.shields.io/badge/powered%20by-GDELT-E63946.svg" alt="Powered by GDELT"></a>
  <a href="https://claude.ai/code"><img src="https://img.shields.io/badge/built%20with-Claude%20Code-D97757.svg" alt="Built with Claude Code"></a>
</p>

<p align="center">
  <a href="https://open-pheme.vercel.app"><b>Demo</b></a> ·
  <a href="ROADMAP.md">Roadmap</a> ·
  <a href="CONTRIBUTING.md">Beitragen</a> ·
  <a href="SECURITY.md">Security</a>
</p>

---

OpenPheme ist ein quelloffener News-Reader für das [GDELT Project](https://www.gdeltproject.org/).
Er durchsucht 250 000+ Nachrichtenquellen weltweit in Echtzeit und zeigt die Treffer
ohne Tracking, Cookies oder algorithmische Sortierung dazwischenzuschalten. Jeder
Artikel führt direkt zur Originalquelle.

Benannt nach Pheme, der griechischen Göttin des Gerüchts und der Nachricht.

## Features

- Volltext-Suche über die [GDELT 2.1 Doc-API](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/)
- Filter nach Sprache, Land, Sortierung (Datum / Relevanz) und Quelle (DE-Qualitätspresse, International, eigene Domain-Liste)
- Themen-Routen mit URL-Hash (`#/topic/klima`, `#/topic/tech` …)
- Aktien-Tab mit Watchlist, interaktivem Chart und GDELT-Marktnachrichten zur aktiven Aktie
- Volumen- und Tonalitäts-Indikator pro Suche (`timelinevol` + `timelinetone`)
- Tastatur-Shortcuts: `/` fokussiert Suche, `g h` Home, `g s` Stocks, `Esc` schließt
- 5 UI-Sprachen — DE / EN / FR / ES / JA
- IndexedDB-Cache überlebt Page-Reloads, Hover-Prefetch macht häufige Klicks instant

## Quickstart

```bash
git clone <repository-url>
cd openpheme
npm install
npm run dev          # localhost:5173
```

Der Production-Build erfordert **Node 18, 20 oder 22** — Vite + Rollup hängen aktuell
auf Node 23+ in der Transform-Phase. `.nvmrc` legt Node 22 fest:

```bash
nvm use
npm run build
npm run preview      # localhost:4173 — viel schneller als der Dev-Server
```

## Stack

React 18 · Vite 6 · Tailwind CSS 3 · Axios · Lucide React.
Kein Backend, kein TypeScript, kein externer Router. Alles, was OpenPheme im Browser
braucht, sind diese fünf Pakete plus die GDELT-API.

## Architektur

```
src/
├── components/   UI-Bausteine (Header, SearchBar, ArticleCard, FilterBar …)
├── screens/      HomeScreen · ResultsScreen · StocksScreen (lazy)
├── hooks/        useGdelt · useTimeline · useToneSummary · useDebounce · useKeyboard
├── services/     gdelt.js — API-Client + Cache · idbCache.js — IndexedDB-Persistenz
├── i18n/         translations.js · LangProvider.jsx
└── router/       useHashRoute.js
```

**Warum so klein?** GDELT macht das Daten-Heavy-Lifting; OpenPheme ist eine reine
Präsentations-Schicht. Drei Bauentscheidungen, die zählen:

1. **Cache-Strategie.** GDELT erzwingt 1 Request alle 5 Sekunden. Jede API-Antwort
   landet im In-Memory-Cache (5 Min TTL) und wird parallel in IndexedDB persistiert,
   damit auch ein Reload aus dem Cache kommt. Leere Antworten werden bewusst nicht
   gecached — sie sind oft transient (Rate-Limit, kurze Indexlücke), und ein
   stale-`[]` würde die UX für die nächste halbe Stunde vergiften.
2. **Stale-while-revalidate.** Bei Filter-Wechseln bleibt die Trefferliste sichtbar
   und ein subtiler Refresh-Indikator zeigt den Hintergrund-Fetch — kein
   Skeleton-Flash.
3. **Deferred secondary calls.** Timeline und aggregierter Tone werden erst
   gefetched, nachdem die Artikel-Liste da ist. Time-to-First-Content sinkt um
   ~30–50 %.

Details: [`src/services/gdelt.js`](src/services/gdelt.js) und
[`src/hooks/useGdelt.js`](src/hooks/useGdelt.js).

## Konfiguration

Build-Zeit-Variablen — lokal in `.env.local`, im Deploy via Vercel oder ähnliches:

| Variable | Default | Zweck |
| --- | --- | --- |
| `VITE_REPO_URL` | `https://github.com/openpheme/openpheme` | GitHub-Button im Header und Footer |
| `VITE_REPO_LABEL` | `/openpheme` | Anzeige hinter dem Button |
| `VITE_APP_NAME` | `OpenPheme` | Statuszeile im Footer |

Vorlage: [`.env.example`](.env.example).

## Farbpalette anpassen

Alle Farben sind CSS-Variablen in [`src/index.css`](src/index.css). Tailwind nutzt
sie über `rgb(var(--x-rgb) / <alpha-value>)`, sodass Alpha-Modifier wie `bg-ink/70`
korrekt funktionieren. Bauhaus-Blau durch etwas anderes ersetzen:

```css
:root {
  --blue-rgb: 35 71 229;   /* anpassen → die ganze App folgt */
}
```

## Mitmachen

Issues und PRs sind willkommen. Vor dem PR ein Blick in
[CONTRIBUTING.md](CONTRIBUTING.md) und die [Roadmap](ROADMAP.md). Sicherheits-Issues
bitte **privat** über [SECURITY.md](SECURITY.md) melden, nicht als öffentliches Issue.

CI prüft Lint + Build bei jedem PR (Node 22). Dependabot schlägt nur Minor- und
Patch-Updates vor; Major-Bumps werden manuell gemacht.

## Acknowledgements

OpenPheme entstand als Experiment, wie weit man mit einem KI-Pair-Programming-Partner
und einem KI-Design-Tool kommt:

- **[Claude Code](https://claude.com/claude-code)** war der Dev-Partner — von der
  Vite-Initialisierung über die GDELT-Integration bis zu IndexedDB-Cache und
  CI-Pipeline.
- **[Claude Design](https://claude.com/product/claude-design)** war die Prototyping-Umgebung — der gesamte
  Bauhaus-editoriale Look wurde dort iteriert (zwei Design-Bundles) und
  anschließend nach React + Tailwind portiert. Auch das Pheme-Logo
  (Mappen + Herold-Trompete) kam von dort.

> This work uses data from The GDELT Project™
> ([gdeltproject.org](https://www.gdeltproject.org/)). GDELT-Daten sind frei nutzbar
> mit Quellenangabe; Artikel-Links führen direkt zur Originalquelle.

## Lizenz

[MIT](LICENSE).
