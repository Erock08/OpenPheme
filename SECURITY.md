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
GitHub Security Advisories:

➡️ https://github.com/Erock08/OpenPheme/security/advisories/new

Alternativ per E-Mail an: **baltikerick@gmail.com**

Bitte beschreibe:
- Welche Komponente / welcher Endpoint betroffen ist
- Reproduktionsschritte
- Mögliche Auswirkung (z. B. XSS, Datenexfiltration)
- Vorgeschlagener Fix, falls vorhanden

## Was OpenPheme NICHT speichert

OpenPheme ist eine reine Client-App und hat keinen eigenen Backend-Server.
Es speichert:

- **localStorage**: Sprachauswahl, eigene Aktien-Ticker — keine PII
- **IndexedDB**: Cache der GDELT-API-Antworten — keine PII

OpenPheme sendet **keine** Daten an Dritte außer:
- **api.gdeltproject.org** — für die News-Suche (Query und Filter sind URL-Parameter)
- **fonts.googleapis.com / fonts.gstatic.com** — für die UI-Schriftarten
  (Self-Hosting der Fonts ist auf der Roadmap, siehe v0.3)

Es gibt kein User-Tracking, kein Analytics, keine Cookies.

## Bekannte Limitierungen

- Der GDELT-API-Endpoint wird ohne Token aufgerufen (öffentliche API) — es
  gibt kein Rate-Limit-Handling. Bei extrem hoher Last könnte GDELT 429s
  liefern; OpenPheme zeigt dann den Error-State.
- Custom-Domain-Eingaben werden gegen eine strikte Regex validiert
  ([siehe `SourceFilter.jsx`](src/components/SourceFilter.jsx)), aber die
  GDELT-API selbst muss man als untrusted External Service betrachten.

## Antwort-Zeit

Wir bemühen uns, **innerhalb von 7 Tagen** eine erste Einschätzung zu geben
und einen Fix oder Workaround **innerhalb von 30 Tagen** bereitzustellen
(je nach Schweregrad).
