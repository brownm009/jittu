# Auftrag: Verlauf absichern und Stufenfehler beheben

| | |
|---|---|
| **Status** | Plan fertig – wartet auf Start web-developer (CEO) |
| **Verantwortlich** | tech-lead |
| **Gestartet** | 10.12.2026 |
| **Hängt zusammen mit** | [Psychologische Prüfung](../2026-12-10-psychologie-pruefung/ergebnis.md), [Inhaltsrunde 1](../2026-12-10-inhaltsrunde-1/auftrag.md) |

## Briefing CEO → tech-lead

Auftrag:  (1) Der Verlauf soll den Text jeder Challenge selbst speichern, damit alte Einträge nach dem
          Umschreiben von topics.js nicht den neuen Text zeigen. (2) Fehler rund um „Kleinerer Schritt“ und
          „Hat nicht geklappt“ beheben (C-R1a, C-R2a aus ergebnis.md).
Warum:    Inhaltsrunde 1 schreibt bald viele Challenges um. Ohne (1) verfälscht das Marcels Verlauf und Tagebuch.
          (2) senkt oder hebt Stufen still und falsch.
Kontext:  ergebnis.md Abschnitt 5; js/core/progress.js (logText, recordResult, recordSkip, smallerStep),
          js/core/store.js (Datenformat). Neue Felder nur optional, Schlüssel 'mutprobe' und Feldnamen bleiben.
          Reihenfolge-Problem bedenken: Alte Einträge ohne Text müssen ihren Text bekommen, bevor neue Inhalte
          ausgeliefert werden (z. B. Migration beim Laden mit eingefrorener Textliste oder Release-Reihenfolge).
Fertig, wenn: Plan + Briefings an web-developer und qa-engineer in briefings/; nach Umsetzung QA-Bericht
          „bestanden“, smoke_test grün, Szenario-Vergleich zeigt nur gewollte Unterschiede.
Nicht tun: Keine UI-Änderungen (Absage-Antwort, Hilfe-Link macht Produkt). Stufenregeln fachlich nicht neu
          erfinden (automatisch vs. angeboten runterstufen bleibt offen). Nicht veröffentlichen ohne Freigabe.

## Plan und Briefings

- Technischer Plan: [plan.md](plan.md)
- [briefings/web-developer.md](briefings/web-developer.md) – Umsetzung Teil 1 und 2, Tests
- [briefings/qa-engineer.md](briefings/qa-engineer.md) – unabhängige Prüfung, erst nach Bericht web-developer

**Kernentscheidung:** Alte Einträge bekommen ihren Text aus einer eingefrorenen Kopie der Texte von
Commit a636484 (`js/core/legacy-texts.js`), Migration beim Laden und beim Backup-Laden. Grund: Der
Service Worker lädt immer die neueste Version; wer ein Release überspringt, würde bei einer Migration
aus `topics.js` schon die neuen Texte bekommen. Bedingung für den release-manager: Geänderte
Challenge-Texte gehen frühestens **zusammen mit** diesem Release live, nie davor.

## Verlauf

- 10.12.2026 – Briefing CEO → tech-lead.
- 10.12.2026 – tech-lead: Code gelesen (progress.js, store.js, today.js, insights.js, sw.js, Tests), Plan und
  Briefings abgelegt. Nächster Schritt: CEO startet web-developer, danach qa-engineer.
