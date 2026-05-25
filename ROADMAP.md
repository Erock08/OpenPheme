# OpenPheme Roadmap

Geplante Funktionen und Verbesserungen für OpenPheme. Vorschläge sind willkommen — gerne als [Issue](https://github.com/Erock08/openpheme/issues) oder Pull Request einreichen.

Status-Legende: ✅ erledigt · 🟡 in Arbeit · ⚪️ geplant · 💡 Idee

---

## v0.1 — MVP (aktuell)

- ✅ GDELT-API-Anbindung (artlist, JSON)
- ✅ Hero-Suche mit Layout-Shift auf Ergebnis-Ansicht
- ✅ Responsives Karten-Grid (3 / 2 / 1 Spalten)
- ✅ Skeleton-Loading-States
- ✅ Empty-State mit „Off-Air"-Illustration
- ✅ Fehlerzustand mit Retry-Button
- ✅ Filter: Sprache, Land, Sortierung (Datum / Relevanz)
- ✅ Bauhaus-Design mit austauschbarer Farbpalette
- ✅ Eigenes Pheme-Logo (Mappen + Herold-Trompete)

## v0.2 — Komfort

- ⚪️ **URL-Sync** — Suchquery + Filter in der URL, damit Treffer teilbar sind
- ⚪️ **Suchhistorie** im LocalStorage (letzte 10 Anfragen als Chips unter der Suchleiste)
- ⚪️ **Paginierung** — Lade-mehr-Button für > 25 Treffer
- ⚪️ **Tastatur-Shortcuts** — `/` fokussiert Suche, `g h` springt zur Startseite
- ⚪️ **Dark-Mode** — Toggle im Header (Ink-on-Cream invertiert)
- ⚪️ **Sprachen für die UI** — Englisch zusätzlich zu Deutsch (`i18n`)

## v0.3 — Inhalte

- ⚪️ **Sentiment-Badges** auf jeder Karte (zweiter API-Call gegen `mode=tonechart`)
- ⚪️ **Themen-Detailseiten** — eigene Routen mit voreingestellten Filtern
- ⚪️ **GDELT-Bildvorschau** (`socialimage`) auf Karten mit Bauhaus-Crop
- ⚪️ **Zeitstrahl-Visualisierung** — Anzahl Treffer pro Tag/Woche als Bauhaus-Diagramm
- ⚪️ **Quellenfilter** — Domain-Whitelist/Blacklist (z. B. nur DE-Qualitätspresse)

## v0.4 — Plattform

- ⚪️ **PWA** — installierbar, Offline-Caching der zuletzt gelesenen Artikel
- ⚪️ **RSS-Export** je Suchanfrage
- ⚪️ **Self-Host-Guide** mit Docker-Image
- ⚪️ **GitHub-Actions-CI** — Lint, Build, Lighthouse
- ⚪️ **GitHub Pages Deployment** als Live-Demo

## v1.0 — Polish

- ⚪️ **Accessibility-Audit** (WCAG AA, Screenreader-Tests, Tastaturnavigation komplett)
- ⚪️ **Performance-Pass** — Core Web Vitals grün, Bundle < 100 KB gzip
- ⚪️ **Logo-PDF / Brandbook** als Download im Repo
- ⚪️ **Versionierte Releases** auf GitHub mit Changelog

## Ideen-Pool

- 💡 **Vergleichsmodus** — zwei Suchanfragen nebeneinander
- 💡 **Sentiment-Heatmap** auf einer Weltkarte
- 💡 **AI-Zusammenfassung** der Top-Treffer (opt-in, lokal via WebLLM oder API-Key)
- 💡 **Browser-Extension** — Markieren + in OpenPheme öffnen
- 💡 **CLI-Tool** für GDELT-Suchen aus dem Terminal

---

Letzte Aktualisierung: 2026-05-25
