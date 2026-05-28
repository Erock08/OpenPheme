# Contributing

Danke fürs Vorbeischauen.

OpenPheme ist absichtlich klein: ein werbefreier, transparenter Reader für die
GDELT-API. Damit das so bleibt, hier ein paar Richtlinien, was reinpasst und wie
ein PR durchgeht.

## Was passt rein

- Bugfixes mit Reproduktion im Issue
- Neue UI-Sprachen (eine zusätzliche Top-Level-Datei in `src/i18n/translations.js`)
- Performance- und Accessibility-Verbesserungen
- Neue GDELT-Modi oder Filteroptionen, die die API ohnehin unterstützt
- Tests — gibt's aktuell keine, jeder Anfang hilft
- Doku-Korrekturen

## Was eher nicht

- Tracking, Analytics, Cookies jeder Art
- Personalisierte Algorithmen oder algorithmische Feed-Sortierung
- Werbung
- State-Management-Bibliotheken (Redux, MobX, Zustand …) — der lokale State reicht
- TypeScript-Migration ohne vorherigen RFC im Issue-Tracker

## Setup

```bash
git clone <repository-url>
cd openpheme
nvm use            # Node 22, siehe .nvmrc
npm install
npm run dev
```

Vor dem PR:

```bash
npm run lint
npm run build
```

CI prüft beides bei jedem Push und PR.

## Konventionen

- **Code-Kommentare auf Deutsch** (Projektsprache; UI-Strings selbst sind übersetzt)
- **Keine hartcodierten UI-Strings** — alles in `src/i18n/translations.js`
- **Keine hartcodierten Farben** — Tailwind-Tokens oder CSS-Variablen
- **Eine Komponente pro Datei**, Default-Export
- **Hooks** in `src/hooks/`, Dateiname beginnt mit `use…`
- **Kein `console.log`** im finalen Code (`console.error` ist okay für echte Fehler)

## Commits

[Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`,
`perf:`, `refactor:`, `docs:`, `chore:`.

## PR-Prozess

1. Branch (`feat/...` oder `fix/...`), PR gegen `main`
2. PR-Template ausfüllen, Issue verlinken
3. CI muss grün sein
4. Review innerhalb von 7 Tagen — sonst gerne einen freundlichen Ping

## Verhalten

Wir orientieren uns am [Contributor Covenant](https://www.contributor-covenant.org/).
Sei freundlich, bleib sachlich, geh davon aus dass die andere Person es gut meint.

## Lizenz

Mit deinem PR stimmst du zu, dass dein Beitrag unter der [MIT-Lizenz](LICENSE)
veröffentlicht wird.
