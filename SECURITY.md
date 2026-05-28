# Security Policy

## Unterstützte Versionen

OpenPheme ist im Pre-1.0-Stadium. Aktuell wird **nur die letzte
veröffentlichte Version** mit Sicherheits-Fixes versorgt.

| Version | Unterstützt |
| ------- | ----------- |
| 0.2.x   | ✅          |
| < 0.2   | ❌          |

## Schwachstelle melden

**Bitte keine Security-Issues öffentlich auf GitHub Issues posten.**

Wenn du eine Schwachstelle gefunden hast, melde sie privat über
**GitHub Security Advisories**:

➡️ `https://github.com/<org>/<repo>/security/advisories/new`
(URL des aktiven Forks)

Bitte beschreibe:
- Welche Komponente / welcher Endpoint betroffen ist
- Reproduktionsschritte
- Mögliche Auswirkung (z. B. XSS, Datenexfiltration)
- Vorgeschlagener Fix, falls vorhanden

## Was OpenPheme NICHT speichert

OpenPheme ist eine reine Client-App und hat keinen eigenen Backend-Server.
Es speichert ausschließlich lokal im Browser:

- **localStorage**: Sprachauswahl, eigene Aktien-Ticker — keine PII
- **IndexedDB**: Cache der GDELT-API-Antworten (TTL 30 Min) — keine PII

OpenPheme sendet **keine** Daten an Dritte außer:
- **api.gdeltproject.org** — für die News-Suche (Query und Filter sind URL-Parameter)
- **fonts.googleapis.com / fonts.gstatic.com** — für die UI-Schriftarten
  (Self-Hosting der Fonts ist auf der Roadmap, siehe v0.3)

Es gibt kein User-Tracking, kein Analytics, keine Cookies.

## Bekannte Limitierungen

- Der GDELT-API-Endpoint wird ohne Token aufgerufen (öffentliche API).
  GDELT erzwingt ein Rate-Limit von **1 Request alle 5 Sekunden**;
  OpenPheme respektiert das im Idle-Prefetch und wirft sonst einen
  `GdeltRateLimitError`, der dem Nutzer angezeigt wird.
- Custom-Domain-Eingaben werden gegen eine strikte Regex validiert
  ([siehe `SourceFilter.jsx`](src/components/SourceFilter.jsx)). Die
  GDELT-API selbst ist als externe Vertrauensgrenze zu betrachten.

## Content-Security-Policy

OpenPheme setzt eine restriktive CSP (siehe [vercel.json](vercel.json)):

- `default-src 'self'`
- `connect-src 'self' https://api.gdeltproject.org`
- `font-src https://fonts.gstatic.com`
- `frame-ancestors 'none'`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

## Antwort-Zeit

Innerhalb von 7 Tagen erste Einschätzung, innerhalb von 30 Tagen Fix
oder Workaround (je nach Schweregrad).
