# Auftrag: Absage zählt als Erfolg, Hilfe sichtbarer

| | |
|---|---|
| **Status** | Spec-Entwurf fertig · Mockup (ux-designer) und Prüfung (accessibility-specialist) stehen aus |
| **Verantwortlich** | head-of-product |
| **Gestartet** | 10.12.2026 |

## Briefing CEO → head-of-product

Auftrag:  Spec + Mockup für (1) eine Antwort wie „Gemacht, aber Absage bekommen“, die als Erfolg zählt
          (B-16), (2) Hilfe sichtbarer: Hilfe-Karte leichter erreichbar (C-R5a), dezenter Link bei Challenges
          mit Krisenbezug (Entscheidung 001: zentral als Link), dezenter Hinweis bei dauerhaft schwerem Verlauf (C-R5b).
Warum:    Wer gefragt hat, hat die Übung geschafft – eine Absage darf nicht als Scheitern zählen. Hilfe muss
          auffindbar sein, ohne zu dramatisieren.
Kontext:  ergebnis.md Abschnitte 5 und 6, Entscheidungen 001–002, Designsystem in css/styles.css,
          js/ui/today.js, js/ui/knowledge.js. Team: ux-designer (Mockup), accessibility-specialist (Prüfung).
Fertig, wenn: Spec in docs/specs/, Mockup in docs/design/ (HTML, mobil 390 px, hell/dunkel), Briefings in
          briefings/. Marcel sieht das Mockup, bevor gebaut wird.
Nicht tun: Nichts in der App bauen. Schwellenwerte für Hinweise nicht final festlegen (Psychologin offen) –
          als einstellbare Annahme markieren.

## Verlauf

- 10.12. head-of-product: Spec-Entwurf → `docs/specs/absage-und-hilfe.md` (Teil A Absage, B Hilfe erreichbar
  + Krisen-Link, C Hinweis bei schwerem Verlauf; Schwellen als Konstanten, `HINT_ENABLED = false`).
  Neue optionale Felder: `LogEntry.ab`, `State.hh`, Inhalt `help` in topics.js.
- 10.12. head-of-product: Briefings → `briefings/ux-designer.md`, `briefings/accessibility-specialist.md`
  (a11y startet nach dem Mockup).
- offen: Mockup, a11y-Bericht, Zusammenführung, Freigabe Mockup durch Marcel, dann Übergabe an Technik/Content.
