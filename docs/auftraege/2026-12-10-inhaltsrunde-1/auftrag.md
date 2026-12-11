# Auftrag: Inhaltsrunde 1 – Befunde der psychologischen Prüfung umsetzen

| | |
|---|---|
| **Status** | Briefings fertig · wartet auf Start P1–P7 und fact-checker durch den CEO |
| **Verantwortlich** | head-of-content |
| **Gestartet** | 10.12.2026 |
| **Hängt zusammen mit** | [Technik: Verlauf absichern](../2026-12-10-technik-verlauf-und-stufen/auftrag.md) (Veröffentlichung erst danach), [Produkt: Absage und Hilfe](../2026-12-10-absage-und-hilfe/auftrag.md) (Hilfe-Link) |

## Briefing CEO → head-of-content

Auftrag:  Die Befunde aus ergebnis.md umsetzen – Abschnitt 2 (Muss), Abschnitt 3 nach Entscheidung 001,
          ohne Abschnitt 4 (übervorsichtig) – nach deinem Vorschlag in Abschnitt 7. Dazu Rahmen-Texte
          (CALM_SENTENCES, FEARS anhängen, Intro-Fakten) und Hinweis im Thema Bewerbung (Entscheidung 003).
Warum:    Sicherer, fachlich sauberer Inhalt vor dem Launch.
Kontext:  docs/entscheidungen/001–003, CLAUDE.md-Regeln. Ablauf: content-author → psychology-advisor →
          fact-checker (fact-checker-Liste aus Abschnitt 5 kann sofort parallel starten).
          Die Technik baut parallel um, dass der Verlauf Texte speichert. Daher: Änderungen in js/data/
          vorbereiten, aber erst nach dem Technik-Release veröffentlichen. Reihenfolge der Varianten nie
          umstellen, nur Inhalte an derselben Position tauschen. FEARS nur hinten anhängen.
Fertig, wenn: Plan + Briefings in briefings/; danach geänderte Inhalte mit Abnahme durch psychology-advisor
          und fact-checker, Änderungsliste alt → neu in ergebnis.md.
Nicht tun: Kein App-Code außerhalb js/data/ und der Intro-Texte. Hilfe-Link/UI macht Produkt. Nicht veröffentlichen.

## Plan (head-of-content)

Schnitt **nach Themen**, nicht nach Befund-Art: So bearbeitet jede Variante genau ein Paket, und Tausch und
Anhebung innerhalb eines Themas bleiben in einer Hand. Dubletten über Themengrenzen sind fest zugeteilt
(P3/P4). Einheitliche Sätze (Hausformeln H1–H4, Hilfe-Link statt Nummer) stehen im gemeinsamen Briefing,
damit parallele Pakete gleich formulieren.

Ablauf je Paket: content-author → psychology-advisor → fact-checker (nur bei [FC] oder neuen Sachbehauptungen)
→ Abnahme head-of-content → CEO → Einbau in js/data/ erst nach dem Technik-Release.
Alle Mitarbeiter liefern als Antwort; der CEO legt die Berichte in `berichte/` ab.

| Paket | Inhalt | Briefing | Start | Status |
|---|---|---|---|---|
| FC | Quellen und Hilfe-Nummern (ergebnis.md Abschn. 5) | [fact-checker.md](briefings/fact-checker.md) | sofort | offen |
| P1 | Leute ansprechen, Nein sagen | [p1](briefings/p1-leute-ansprechen-nein-sagen.md) | sofort | offen |
| P2 | Telefonieren & fragen, Erzählen, Werkzeug Anruf-Spickzettel (`when`) | [p2](briefings/p2-telefonieren-erzaehlen.md) | sofort | offen |
| P3 | Konflikte, Freundschaften | [p3](briefings/p3-konflikte-freundschaften.md) | sofort | offen |
| P4 | Zuhören, Auftreten | [p4](briefings/p4-zuhoeren-auftreten.md) | sofort | offen |
| P5 | Gruppen, Tiefgang | [p5](briefings/p5-gruppen-tiefgang.md) | sofort | offen |
| P6 | Bewerbung & Job inkl. Themenbeschreibung (003) | [p6](briefings/p6-bewerbung.md) | sofort | offen |
| P7 | CALM_SENTENCES, FEARS (anhängen), Text nach „Zu schwer“ | [p7](briefings/p7-rahmen-texte.md) | sofort | offen |
| P8 | Intro-Slides 1–5 (+ facts.js Z. 8 falls nötig) | [p8](briefings/p8-intro-texte.md) | nach FC | wartet |

Gemeinsame Teile und Vorlagen: [gemeinsam-content-author.md](briefings/gemeinsam-content-author.md) (jedem
content-author-Briefing beilegen), [vorlage-psychology-advisor.md](briefings/vorlage-psychology-advisor.md),
[vorlage-fact-checker-nachpruefung.md](briefings/vorlage-fact-checker-nachpruefung.md).

[FC]-Zeilen in P2 (A-29) und P6 (C-B9, C-B11) schreibt der Autor vorläufig; sie werden bei der Abnahme mit
dem fact-checker-Bericht abgeglichen. [Fachperson]-Zeilen sind vorläufig und gehen auf die Liste für die
Psychologin (Entscheidung offen).

## Verlauf

- 10.12.2026 – Briefing vom CEO erhalten.
- 10.12.2026 – head-of-content: Pakete festgelegt, 12 Briefing-Dateien in `briefings/` abgelegt.
