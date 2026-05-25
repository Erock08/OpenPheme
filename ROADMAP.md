# OpenPheme Roadmap

Geplante Funktionen und Verbesserungen für OpenPheme. Vorschläge sind willkommen — gerne als [Issue](https://github.com/Erock08/OpenPheme/issues) oder Pull Request einreichen.

Status-Legende: ✅ erledigt · 🟡 in Arbeit · ⚪️ geplant · 💡 Idee

---

## v0.1 — MVP

- ✅ GDELT-API-Anbindung (artlist, JSON)
- ✅ Hero-Suche mit Layout-Shift auf Ergebnis-Ansicht
- ✅ Responsives Karten-Grid (3 / 2 / 1 Spalten)
- ✅ Skeleton-Loading-States
- ✅ Empty-State mit „Off-Air"-Illustration
- ✅ Fehlerzustand mit Retry-Button
- ✅ Filter: Sprache, Land, Sortierung (Datum / Relevanz)
- ✅ Bauhaus-Design mit austauschbarer Farbpalette
- ✅ Eigenes Pheme-Logo (Mappen + Herold-Trompete)

## v0.2 — Comfort & Content (aktuell)

- ✅ **5 UI-Sprachen** — Deutsch, Englisch, Französisch, Spanisch, Japanisch + LangPicker im Header (localStorage-Persistenz)
- ✅ **Tastatur-Shortcuts** — `/`, `Esc`, `g h`, `g s` + Hint-Overlay unten rechts
- ✅ **Aggregierter Sentiment-Badge** — zweiter API-Call gegen `mode=timelinetone`
- ✅ **Themen-Detailseiten** mit Hash-Routing (`#/topic/klima`, `#/topic/tech`, …) und Preset-Queries
- ✅ **GDELT-Bildvorschau** (`socialimage`) auf Karten mit Bauhaus-Crop und Fallback auf Farbblock
- ✅ **Timeline-Visualisierung** — Artikelvolumen pro Tag als Bauhaus-Balkenchart (`mode=timelinevol`)
- ✅ **Quellenfilter** mit Domain-Whitelist (DE-Qualitätspresse, International, Custom)
- ✅ **Stocks-Reiter** mit Indizes, interaktivem Chart, Watchlist und Live-GDELT-Marktnachrichten

## v0.3 — Komfort II

- ⚪️ **Suchhistorie** im LocalStorage (letzte 10 Anfragen als Chips unter der Suchleiste)
- ⚪️ **Paginierung** — Lade-mehr-Button für > 25 Treffer
- ⚪️ **Dark-Mode** — Toggle im Header (Ink-on-Cream invertiert)
- ⚪️ **URL-Sync für Filter** — Filter-Zustand im Hash mitführen, damit komplette Such-States teilbar sind
- ⚪️ **Echte Marktdaten** im Stocks-Reiter (Finnhub / Twelve Data API)
- ⚪️ **Per-Artikel-Sentiment** wenn GDELT-Artlist Tone exponiert (oder via Side-Call)

## v0.4 — Plattform

- ⚪️ **PWA** — installierbar, Offline-Caching der zuletzt gelesenen Artikel
- ⚪️ **RSS-Export** je Suchanfrage
- ⚪️ **Self-Host-Guide** mit Docker-Image
- ⚪️ **GitHub-Actions-CI** — Lint, Build, Lighthouse
- ⚪️ **GitHub Pages Deployment** als Live-Demo

---

Letzte Aktualisierung: 2026-05-25
