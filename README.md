# OpenPheme

> Globale Nachrichten. Offen. Transparent.

OpenPheme ist ein quelloffener News-Reader für das [GDELT-Projekt](https://www.gdeltproject.org/) — Echtzeitsuche in der Weltpresse, ohne Werbung, ohne Algorithmus, ohne Meinungsspalte.

Benannt nach **Pheme**, der griechischen Göttin des Gerüchts und der Nachricht.

---

## Features

- 🌍 **Echtzeit-Suche** über die GDELT 2.1 Doc-API (250 000+ Quellen weltweit)
- 🎨 **Bauhaus-Editorial-Design** — Instrument Serif + Space Grotesk + JetBrains Mono, harte Schatten, keine abgerundeten Ecken
- 🔎 **Filter** nach Sprache, Land und Sortierung (Datum / Relevanz)
- ⚡ **Skeleton-Loading-States** + Empty-State-Illustration für leere Treffer
- 🛡️ **Kein Tracking, keine Cookies, keine Werbung**
- 🧩 **MIT-lizenziert** — beliebig self-hostbar und forkbar

## Tech-Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (Bauhaus-Palette als CSS-Variablen austauschbar)
- **Axios** für API-Anfragen
- **Lucide React** für Icons

## Schnellstart

```bash
git clone https://github.com/Erock08/openpheme.git
cd openpheme
npm install
npm run dev
```

Dev-Server läuft danach auf [http://localhost:5173](http://localhost:5173).

### Produktions-Build

```bash
npm run build      # erzeugt dist/
npm run preview    # bedient dist/ lokal zum Testen
```

## Projektstruktur

```
openpheme/
├── public/                  # statische Assets (Favicon)
├── src/
│   ├── components/          # alle UI-Komponenten
│   │   ├── ArticleCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorState.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Manifesto.jsx
│   │   ├── PhemeLogo.jsx
│   │   ├── ResultsCount.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SkeletonCard.jsx
│   │   ├── Ticker.jsx
│   │   └── TopicChips.jsx
│   ├── hooks/
│   │   └── useGdelt.js      # Lade-/Fehler-/Datenzustand
│   ├── services/
│   │   └── gdelt.js         # GDELT-API-Client + Normalisierung
│   ├── App.jsx              # Layout, Routing zwischen Home und Ergebnissen
│   ├── index.css            # Tailwind-Direktiven + CSS-Variablen + Animationen
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## API

OpenPheme spricht die [GDELT Doc 2.1 API](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/) direkt aus dem Browser — kein eigenes Backend erforderlich.

Beispielanfrage:

```
https://api.gdeltproject.org/api/v2/doc/doc
  ?query=klima
  &mode=artlist
  &format=json
  &maxrecords=25
  &sort=DateDesc
```

Die gesamte API-Logik liegt in [`src/services/gdelt.js`](src/services/gdelt.js).

## Farbpalette anpassen

Alle Farbtokens sind CSS-Variablen in [`src/index.css`](src/index.css). Beispiel: andere Akzentfarbe einsetzen:

```css
:root {
  --blue: #2347E5;  /* Bauhaus-Blau ersetzen → alles aktualisiert sich */
}
```

## Self-Hosting

Das gebaute `dist/`-Verzeichnis ist eine reine statische Single-Page-App und läuft auf jedem statischen Hoster (Netlify, Vercel, Cloudflare Pages, GitHub Pages, eigener NGINX).

## Beitragen

Pull Requests willkommen! Siehe [ROADMAP.md](ROADMAP.md) für geplante Features.

## Lizenz

[MIT](LICENSE) © 2026 Erock08

## Credits

- Daten: [GDELT Project](https://www.gdeltproject.org/)
- Design: Bauhaus-Editorial, entstanden in Claude Design
- Logo: drei Mappen (Archiv) + klassische Herold-Trompete (Pheme)
