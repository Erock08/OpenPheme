# Roadmap

Was schon drin ist, was als Nächstes kommt, und was noch ungeplant in der Ideen-Schublade
liegt. Vorschläge gerne als Issue oder PR.

Status: ✅ released · 🟡 in Arbeit · ⚪️ geplant · 💡 Idee

---

## v0.1 — MVP

- ✅ GDELT-Anbindung (`mode=artlist`)
- ✅ Hero-Suche mit Layout-Shift auf Ergebnis-Ansicht
- ✅ Responsives Karten-Grid, Skeleton-Loading, Empty- und Error-States
- ✅ Filter: Sprache, Land, Sortierung
- ✅ Bauhaus-editoriales Design mit austauschbarer Farbpalette
- ✅ Pheme-Logo (Mappen + Herold-Trompete)

## v0.2 — Comfort & Content *(aktuelle Version)*

- ✅ 5 UI-Sprachen (DE / EN / FR / ES / JA) mit LangPicker
- ✅ Tastatur-Shortcuts (`/`, `g h`, `g s`, `Esc`) + Hint-Overlay
- ✅ Themen-Detailseiten via Hash-Routing
- ✅ GDELT-Bildvorschau auf Karten (Bauhaus-Crop, Fallback auf Farbblock)
- ✅ Timeline-Visualisierung (`mode=timelinevol`)
- ✅ Aggregierter Tone-Badge (`mode=timelinetone`)
- ✅ Domain-Whitelist (DE-Qualitätspresse, International, eigene Domains)
- ✅ Stocks-Tab mit Watchlist, Charts, Live-GDELT-Marktnachrichten und Stock-Suche
- ✅ Performance: In-Memory + IndexedDB-Cache, Stale-while-revalidate, Hover-Prefetch, Idle-Prefetch, Code-Splitting
- ✅ Security: CSP, HSTS, ErrorBoundary, Domain-Input-Validierung
- ✅ OSS-Infrastruktur: ESLint, GitHub Actions CI, Dependabot, Issue-Templates, SECURITY.md

## v0.3 — Komfort II

- ✅ Dark-Mode-Toggle im Header (Sonne/Mond, respektiert `prefers-color-scheme`, persistent)
- ⚪️ Suchhistorie im LocalStorage (letzte 10 Anfragen als Chips unter der Suchleiste)
- ⚪️ Paginierung — Lade-mehr-Button für > 15 Treffer
- ⚪️ URL-Sync für Filter — Filter-Zustand im Hash mitführen, damit Such-States teilbar sind
- ⚪️ Self-Hosting der Fonts (statt Google Fonts) für strengere CSP
- ⚪️ Echte Marktdaten im Stocks-Reiter (Finnhub, Twelve Data, Alpha Vantage …)
- ⚪️ Per-Artikel-Sentiment, falls GDELT-Artlist Tone direkt liefert oder über Side-Call sinnvoll

## v0.4 — Plattform

- ⚪️ PWA — installierbar, Offline-Caching der zuletzt gelesenen Artikel
- ⚪️ RSS-Export je Suchanfrage und je Topic-Route
- ⚪️ Self-Hosting-Guide mit Docker-Image und nginx-Config
- ⚪️ GitHub-Pages-Deployment als alternative Live-Demo
- ⚪️ Stock-Tracker mit echten Markt-APIs

## Ideen ohne Versionsnummer

- 💡 Benachrichtigung wenn neue Treffer zu einer gespeicherten Suche auftauchen
- 💡 Vergleichs-Modus: zwei Topics nebeneinander
- 💡 Lokale Volltext-Suche im IndexedDB-Cache (Offline-Search)
- 💡 Browser-Extension für Quick-Search aus der Adresszeile

---

Letzte Aktualisierung: 2026-05-28
