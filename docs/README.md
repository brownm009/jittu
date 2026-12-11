# Firmen-Ablage

Alles, was die Firma hinter Jittu erarbeitet, liegt hier – nicht im App-Code. Regeln zum
Auftragsfluss stehen in `../CLAUDE.md`.

```
docs/
├── auftraege/                    ein Ordner pro größerem Auftrag
│   └── JJJJ-MM-TT-kurzname/
│       ├── auftrag.md            Briefing CEO → Lead, Status, Verlauf
│       ├── briefings/            Briefings Lead → Mitarbeiter
│       ├── berichte/             Berichte Mitarbeiter → Lead (unverändert)
│       └── ergebnis.md           Zusammenfassung Lead → CEO, Empfehlungen
├── entscheidungen/               Entscheidungen von Marcel, nummeriert (001-…md)
├── specs/                        Feature-Specs vom Head of Product
├── design/                       Mockups vom UX-Designer (HTML)
├── roadmap.md                    Roadmap bis zum Store-Launch
└── changelog.md                  Was in welcher Version veröffentlicht wurde
```

Ordner und Dateien werden erst angelegt, wenn sie gebraucht werden.

## Aufträge

| Auftrag | Status |
|---|---|
| [2026-12-10 Psychologische Prüfung der Challenges](auftraege/2026-12-10-psychologie-pruefung/auftrag.md) | Ergebnis fertig ([ergebnis.md](auftraege/2026-12-10-psychologie-pruefung/ergebnis.md)) · wartet auf Entscheidungen Marcel |
| [2026-12-10 Verlauf absichern und Stufenfehler](auftraege/2026-12-10-technik-verlauf-und-stufen/auftrag.md) | Planung (Technik) |
| [2026-12-10 Inhaltsrunde 1](auftraege/2026-12-10-inhaltsrunde-1/auftrag.md) | Planung (Inhalte) |
| [2026-12-10 Absage zählt, Hilfe sichtbarer](auftraege/2026-12-10-absage-und-hilfe/auftrag.md) | Planung (Produkt) |
