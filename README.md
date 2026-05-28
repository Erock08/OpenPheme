# OpenPheme

> Globale Nachrichten. Offen. Transparent.

OpenPheme ist ein quelloffener News-Reader für das [GDELT-Projekt](https://www.gdeltproject.org/) — Echtzeitsuche in der Weltpresse, ohne Werbung, ohne Algorithmus, ohne Meinungsspalte.

Benannt nach **Pheme**, der griechischen Göttin des Gerüchts und der Nachricht.

---

## ✨ Features (v0.2)

### Nachrichten
- 🌍 **Echtzeit-Suche** über die GDELT 2.1 Doc-API (250 000+ Quellen weltweit)
- 🔎 **Filter** nach Sprache, Land, Sortierung (Datum / Relevanz) und **Quelle** (DE-Qualitätspresse, Int. Quality, eigene Domain-Liste)
- 📈 **Timeline-Diagramm** — Artikelvolumen pro Tag als Bauhaus-Balkenchart
- 🌡️ **Aggregierter Sentiment-Badge** über der Trefferliste (via GDELT `timelinetone`)
- 🖼️ **Bildvorschau** auf Karten — GDELT-`socialimage` mit Bauhaus-Crop
- 🧭 **Themen-Detailseiten** mit eigenen URL-Routen (`#/topic/klima` etc.)

### Aktien
- 📊 **Stocks-Reiter** mit Live-Indizes (S&P, Nasdaq, Dow, DAX, Nikkei, FTSE)
- 📉 **Interaktives Chart** mit Range-Tabs (1D / 5D / 1M / 3M / 1Y / ALL)
- 👀 **Watchlist** mit 8 Aktien — Klick wechselt den Chart
- 📰 **Marktnachrichten** zur ausgewählten Aktie, live aus GDELT

### UX
- 🌐 **5 UI-Sprachen** — Deutsch, Englisch, Französisch, Spanisch, Japanisch (LangPicker im Header)
- ⌨️ **Tastatur-Shortcuts** — `/` fokussiert Suche, `g h` Home, `g s` Stocks, `Esc` schließt
- 🎨 **Bauhaus-Editorial-Design** — Instrument Serif + Space Grotesk + JetBrains Mono, harte Schatten, keine abgerundeten Ecken
- ⚡ **Skeleton-Loading-States** + „Off-Air"-Empty-State-Illustration
- 🛡️ **Kein Tracking, keine Cookies, keine Werbung**
- 🧩 **MIT-lizenziert** — beliebig self-hostbar und forkbar

## Tech-Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (Bauhaus-Palette als CSS-Variablen austauschbar)
- **Axios** für API-Anfragen
- **Lucide React** für Icons
- **Keine externe Routing-Bibliothek** — minimaler Hash-Router
- **Keine i18n-Bibliothek** — eigener React-Context mit localStorage-Persistenz

## Schnellstart

```bash
git clone https://github.com/<your-org>/openpheme.git
cd openpheme
npm install
npm run dev
```

Dev-Server läuft danach auf [http://localhost:5173](http://localhost:5173).

### Produktions-Build

Der Build benötigt **Node 18, 20 oder 22** — Node 23 und 24 hängen aktuell
bei Vite + Rollup in der Transform-Phase ([bekanntes Issue](https://github.com/vitejs/vite/issues)).

**Mit nvm (empfohlen):**

```bash
nvm install 22       # einmalig
nvm use              # liest .nvmrc → Node 22
npm install          # Dependencies für Node 22 neu auflösen
npm run build        # erzeugt dist/
npm run preview      # bedient dist/ lokal zum Testen
```

**Ohne nvm, mit Homebrew:**

```bash
brew install node@22
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
npm install
npm run build
```

Der gebaute `dist/`-Ordner lädt im Browser 3–5× schneller als der Dev-Server,
weil Vite alle Module bundlet, minifiziert und tree-shaked.

## Tastatur-Shortcuts

| Taste | Aktion |
| --- | --- |
| `/` | Suche fokussieren |
| `Esc` | Suchfeld leeren / Modal schließen |
| `g h` | Zur Startseite |
| `g s` | Zum Aktien-Bereich |

## URL-Routen

| Hash | Seite |
| --- | --- |
| `#/` oder leer | Startseite mit Hero |
| `#/search?q=…` | Suchergebnisse |
| `#/topic/<id>` | Themen-Detailseite (`klima`, `tech`, `politics`, …) |
| `#/stocks` | Aktien-Reiter |
| `#/about` | Manifest auf der Startseite |

## Projektstruktur

```
openpheme/
├── public/                  # statische Assets (Favicon)
├── src/
│   ├── components/          # alle UI-Komponenten (Header, SearchBar, Cards …)
│   ├── screens/             # HomeScreen, ResultsScreen, StocksScreen
│   ├── i18n/                # Sprach-Wörterbücher + LangProvider
│   ├── router/              # minimaler Hash-Router
│   ├── hooks/               # useGdelt, useTimeline, useToneSummary, useKeyboardShortcuts
│   ├── services/
│   │   └── gdelt.js         # GDELT-API-Client (artlist + timelinevol + timelinetone)
│   ├── data/
│   │   └── stocks.js        # Indizes, Watchlist, pseudo-Walk
│   ├── App.jsx              # Layout + Router + globale Shortcuts
│   ├── index.css            # Tailwind + CSS-Variablen + Animationen
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## API

OpenPheme spricht die [GDELT Doc 2.1 API](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/) direkt aus dem Browser — kein eigenes Backend erforderlich.

Genutzte Modi:
- `mode=artlist` — Artikelliste mit Domain, Land, Datum, Bild
- `mode=timelinevol` — Artikelvolumen pro Tag (für das Bauhaus-Balkenchart)
- `mode=timelinetone` — durchschnittliche Tonalität (für den Sentiment-Badge)

Beispielanfrage:

```
https://api.gdeltproject.org/api/v2/doc/doc
  ?query=klima (domain:spiegel.de OR domain:zeit.de)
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

[MIT](LICENSE) © 2026 The OpenPheme Contributors

## Credits

> This work uses data from The GDELT Project™ ([gdeltproject.org](https://www.gdeltproject.org/)).
> GDELT-Daten sind frei nutzbar mit Quellenangabe; Artikel-Links führen
> direkt zur Original-Quelle.
