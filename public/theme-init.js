// Setzt data-theme VOR dem ersten Paint, damit Dark-Mode-Nutzer keinen
// hellen Blitz sehen (FOUC-Schutz). Synchron im <head> geladen, also
// vor dem React-Bundle. CSP-konform, weil als eigene Datei (script-src 'self').
// Muss mit der Logik in src/theme/ThemeProvider.jsx übereinstimmen.
;(function () {
  try {
    var stored = localStorage.getItem('openpheme.theme')
    var theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
    document.documentElement.dataset.theme = theme
  } catch (e) {
    document.documentElement.dataset.theme = 'light'
  }
})()
