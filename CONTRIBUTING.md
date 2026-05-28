# Contributing to OpenPheme

Vielen Dank, dass du beitragen möchtest! 🎉

OpenPheme ist ein kleines Open-Source-Projekt mit klarem Fokus: ein
schneller, werbefreier, transparenter News-Reader auf Basis der
[GDELT-API](https://www.gdeltproject.org/).

## Was passt rein, was nicht?

**Gerne gesehen:**
- Bugfixes (mit Reproduktion im Issue)
- Neue UI-Sprachen (Schritt: `src/i18n/translations.js`)
- Performance-Verbesserungen
- Accessibility-Fixes (a11y / WCAG)
- Neue Filter / Sortier-Optionen, die GDELT unterstützt
- Tests (es gibt aktuell keine — gerne ändern!)
- Verbesserung der Doku

**Passt eher nicht rein:**
- Tracking / Analytics jeder Art
- Werbung
- Personalisierte Algorithmen / Feed-Sortierung
- Schwere Frameworks (z. B. Redux, MobX) — wir bleiben minimal
- TypeScript-Migration ohne vorherigen RFC

## Erste Schritte

```bash
git clone https://github.com/<your-org>/openpheme.git
cd openpheme
nvm use            # liest .nvmrc → Node 22
npm install
npm run dev        # localhost:5173
```

## Vor dem PR

```bash
npm run lint       # ESLint muss sauber durchlaufen
npm run build      # Production-Build muss erfolgreich sein
```

CI prüft beides automatisch bei jedem PR.

## Code-Konventionen

- **Sprache der Code-Kommentare:** Deutsch (Projektsprache)
- **UI-Strings:** keine hartcodierten Strings in Komponenten — alle
  übersetzbaren Strings gehören in `src/i18n/translations.js`
- **Farben:** keine hartcodierten Hex-Werte — immer über die
  CSS-Variablen / Tailwind-Tokens (`bg-blue`, `text-ink`, …)
- **Komponenten:** eine Komponente pro Datei, Export als default
- **Hooks:** in `src/hooks/`, Datei beginnt mit `use…`
- **Keine `console.log`** im finalen Code (Lint-Warning); `console.error`
  ist ok für echte Fehler

## Commits

[Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` neues Feature
- `fix:` Bugfix
- `perf:` Performance-Verbesserung
- `refactor:` Refactor ohne Verhaltensänderung
- `docs:` nur Doku
- `chore:` Tooling, CI, Build

## PR-Prozess

1. Fork erstellen, eigenen Branch (`feat/xy`, `fix/xy`)
2. PR gegen `main` aufmachen, PR-Template ausfüllen
3. CI muss grün sein
4. Review abwarten — wir versuchen, innerhalb von 7 Tagen zu reagieren

## Verhalten

Wir orientieren uns am
[Contributor Covenant](https://www.contributor-covenant.org/) —
respektvoll, sachlich, willkommen heißend.

## Lizenz

Mit deinem PR stimmst du zu, dass dein Beitrag unter der
[MIT-Lizenz](LICENSE) veröffentlicht wird.
