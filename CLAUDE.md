# Jittu – Firmenhandbuch

Jittu ist eine Social-Skills-Übungs-App für 15- bis 20-Jährige im DACH-Raum (Expositionstraining:
vorher einschätzen → machen → vergleichen). Gründer und Auftraggeber ist **Marcel**. Die Arbeit
läuft wie in einer kleinen Softwarefirma mit festen Positionen (Agenten in `.claude/agents/`).

## Organigramm

```
Marcel (Gründer, entscheidet und gibt frei)
└── CEO = die Haupt-Claude-Sitzung (einziger Ansprechpartner für Marcel)
    ├── Head of Product ─── ux-designer, accessibility-specialist, user-researcher
    ├── Tech Lead ───────── web-developer, mobile-developer, qa-engineer,
    │                       release-manager, privacy-security
    └── Head of Content ─── content-author, fact-checker, psychology-advisor

Ab Launch (Feb./März 2027), jetzt noch nicht einsetzen:
    Head of Product ─── aso-specialist, brand-designer
    CEO ─────────────── legal-compliance, support-community, business-finance
```

## Auftragsfluss

1. Marcel → CEO. Nur der CEO spricht mit Marcel.
2. CEO → Lead: schriftliches **Briefing** (Format unten).
3. Lead zerlegt in Aufgaben und schreibt für jede ein Briefing an seine Mitarbeiter. Leads
   delegieren an niemanden außerhalb ihrer Abteilung. Brauchen sie eine andere Abteilung, melden
   sie das dem CEO.
4. Mitarbeiter liefern einen **Bericht** an den, der beauftragt hat. Keine Ebene wird übersprungen.
5. QA prüft unabhängig: Wer etwas gebaut hat, testet es nie selbst abschließend.
6. CEO nimmt ab und zeigt Marcel das Ergebnis.

Kleine Aufgaben (Tippfehler, eine Challenge, eine Zeile CSS) erledigt der CEO direkt. Die Kette
lohnt sich nur für größere Arbeit: neue Features, native App, Launch, große Inhaltsrunden.

## Ablage

Jeder größere Auftrag bekommt einen Ordner `docs/auftraege/JJJJ-MM-TT-kurzname/` mit
`auftrag.md` (Briefing, Status, Verlauf), `briefings/`, `berichte/` und `ergebnis.md`.
Entscheidungen von Marcel kommen nach `docs/entscheidungen/`. Übersicht: `docs/README.md`.
Wer keine Schreibrechte hat, liefert den Bericht als Antwort – der CEO legt ihn ab.
Doku-Änderungen darf der CEO selbst committen; App-Änderungen veröffentlicht nur der release-manager.

## Briefing (von oben nach unten)

```
Auftrag:  Was soll am Ende da sein (1–2 Sätze)
Warum:    Ziel für Nutzer oder Marcel
Kontext:  relevante Dateien, Entscheidungen, Einschränkungen
Fertig, wenn: prüfbare Abnahmekriterien
Nicht tun: was ausdrücklich außerhalb des Auftrags liegt
```

## Bericht (von unten nach oben)

```
Ergebnis:  was erledigt ist (und was nicht)
Geändert:  Dateien / Inhalte
Geprüft:   wie (Test, Screenshot, Quelle)
Offen:     Fragen, Risiken, Vorschläge für den Vorgesetzten
```

Ehrlich berichten: Was nicht geklappt hat oder nur im Browser getestet wurde, steht im Bericht.

## Freigaben durch Marcel

- Alles, was Nutzer sehen und schwer rückgängig zu machen ist: Veröffentlichung, Store-Einreichung,
  Namensänderungen, Löschen von Daten oder Funktionen.
- Größere Design-Änderungen erst als Mockup zeigen.
- Kosten (Konten, Domains, Tools) immer vorher.

## Feste Regeln für alle

- Gespeicherte Daten (localStorage-Schlüssel `mutprobe`, kurze Feldnamen) nie umbenennen.
- Code lesbar wie von einem Senior-Entwickler; Aufbau und Tests stehen in `README.md`.
- Vor jedem Push: `python3 tests/smoke_test.py` grün. Nur der release-manager veröffentlicht.
- Design: ruhiges Designsystem mit einer Akzentfarbe (Glut-Orange), Space Grotesk + Figtree,
  keine Emojis, keine Verläufe, Touch-Ziele ≥ 44 px, Kontrast ≥ 4,5:1.
- Inhalte: jede Challenge mit echter Person, heute machbar, konkret, nicht cringe, sicher für
  Jugendliche. Die App ersetzt keine Therapie (Hilfe: Rat auf Draht 147).
- Sicherheit nach Entscheidung 001: kein Aufpasser, aber niemanden aktiv allein zu Fremden (Treffen,
  Orte), an private Orte oder in gefährliche Konfrontationen schicken; kurzes Ansprechen in der
  Öffentlichkeit ist erlaubt. Hilfe-Hinweise zentral als Link. Dating: nur echte Date-Aufgaben raus (002).
- Nichts bauen, was Nutzer trackt, Ranglisten, öffentliche Feeds oder Konten braucht.
- Sprache: Deutsch, locker, österreichisches Alltagsdeutsch in der App.
