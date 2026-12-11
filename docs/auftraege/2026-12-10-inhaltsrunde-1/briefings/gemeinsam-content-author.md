# Gemeinsamer Teil der Briefings an den content-author (Pakete P1–P8)

head-of-content → content-author, 10.12.2026. Gilt für jedes Paket. Das Paket-Briefing sagt, welche
Stellen du bearbeitest. Lies beides.

## Warum
Die psychologische Prüfung hat 124 Befunde zu den Challenges ergeben. Vor dem Launch sollen die Inhalte
sicher, richtig gestuft und fachlich sauber sein. Du schreibst die neuen Texte. Danach prüfen
psychology-advisor und fact-checker, dann nehme ich ab.

## Pflichtlektüre
- `/home/claude/jittu/CLAUDE.md` (Regeln, Berichtsformat)
- `/home/claude/jittu/docs/auftraege/2026-12-10-psychologie-pruefung/ergebnis.md`: Abschnitte 2, 3 und 4
- Der Prüferbericht zu deinen Themen (steht im Paket-Briefing), dort die Befundtabelle mit Begründung und Vorschlag
- `/home/claude/jittu/docs/entscheidungen/001-vorsichts-regel.md`, `002-dating.md`, `003-bewerbung-nur-fuer-suchende.md`
- `/home/claude/jittu/docs/auftraege/2026-12-10-psychologie-pruefung/briefings/gemeinsam.md`: Abschnitt „So läuft die App“
- `/home/claude/jittu/js/data/topics.js` (nur lesen)

## Regeln für jeden neuen Text
1. **Position bleibt.** Du änderst nur Inhalte an einer bestehenden Stelle (Thema/Stufe/Variante). Keine
   neuen oder gelöschten Varianten oder Stufen, nichts umsortieren. Wenn eine Variante „eine Stufe höher“
   gehört, ersetzt du sie an ihrer Stelle durch eine passende und schreibst den alten Inhalt, falls er
   gut ist, auf eine freie Stelle der anderen Stufe, aber nur, wenn dort ohnehin ein Befund ersetzt wird.
   Zwei Varianten derselben Stufe dürfen ihre Inhalte tauschen; das sind zwei Zeilen in der Liste.
2. **Challenge:** ein Satz in Du-Form, höchstens **110 Zeichen** (Leerzeichen mitgezählt), echte Person,
   heute machbar, konkret und beobachtbar, nicht cringe, lockeres österreichisches Alltagsdeutsch, keine
   Emojis, keine Therapie-Sprache.
3. **Tipp:** kurz, gern mit Beispielsatz in „…“. Richtwert: nicht länger als die bisherigen Tipps
   (etwa 90 Zeichen). Der Tipp lenkt auf das **eigene Tun**, nicht auf die Reaktion der anderen.
4. **Variante 0** jeder Stufe ist die typischste Variante der Stufe: Sie ist Einstufungsfrage (Stufe 2, 4, 6)
   und Ziel von „Kleinerer Schritt“. Nicht die leichteste, nicht die schwerste.
5. **Stufen:** Jede Stufe spürbar schwerer als die vorige, die 4 Varianten einer Stufe etwa gleich schwer.
   Stufe 1 muss auch bei starker Angst schaffbar sein.
6. **Keine Dubletten**, auch nicht über Themen hinweg. Vor jedem neuen Text in topics.js mit Grep nach
   ähnlichen Formulierungen suchen. Andere Pakete laufen parallel; Überschneidungen mit deren neuen Texten
   prüfe ich bei der Abnahme.
7. **Sicherheit (Entscheidung 001):** niemanden aktiv allein zu Fremden (Treffen, Orte), an private Orte
   oder in gefährliche Konfrontationen schicken. Kurzes Ansprechen in der Öffentlichkeit bleibt erlaubt.
   Kein Alkohol, niemanden bloßstellen (andere nicht, dich selbst nicht vor Gleichaltrigen).
8. **Dating (Entscheidung 002):** nur echte Flirt- oder Date-Aufgaben sind raus. Neutrale Kontakt-Aufgaben
   (nach Nummer oder Insta fragen) bleiben.

## Hausformeln – genau so verwenden, nicht umformulieren
| Nr | Wann | Wortlaut |
|---|---|---|
| H1 | Erfolg hängt an einer Zusage oder Antwort anderer (Einladung, Bitte, Anfrage, Kontakt) | „Geschafft ist's, wenn du gefragt hast – die Antwort ist nicht dein Job.“ Kurzform, wenn der Tipp sonst zu lang wird: „Gefragt ist geschafft.“ |
| H2 | Konfrontation, die eskalieren kann (Liste im Paket-Briefing) | „Nur, wenn du dich dabei sicher fühlst.“ |
| H3 | Situation, aus der man raus können soll | „Du darfst jederzeit aufhören.“ (bei Grenzen auch: „Du darfst auch gehen.“) |
| H4 | Eigene Offenbarung | „Nur so viel, wie sich gut anfühlt – nichts, was andere betrifft.“ |

- **Keine Ergebnisversprechen** in Tipps („Leute helfen gern“, „bleibt jahrelang hängen“, „öffnet jede
  Tür“). Wo nötig: H1 oder ein Satz, der aufs Beobachten lenkt („Schau, wie die Person wirklich reagiert.“).
- **Keine Hilfe-Nummern in Tipps** (Entscheidung 001). Stattdessen markierst du die Variante in der Spalte
  „Hilfe-Link“ mit „ja“. Den Link zur Hilfe-Karte baut Produkt. Ein Satz wie „Du musst das nicht allein
  tragen“ im Tipp ist erlaubt.
- **Fachperson-Punkte:** Wo der Prüfer „mit Psychologin klären“ schreibt (im Paket-Briefing mit
  [Fachperson] markiert), schreibst du vorläufig nach seinem Vorschlag und markierst die Zeile mit
  [Fachperson]. Das blockiert nichts.
- **Fakten-Punkte:** Wo ein Text an einer Quelle oder Rechtslage hängt (im Paket-Briefing mit [FC]),
  schreibst du vorläufig und markierst die Zeile mit [FC]. Der fact-checker prüft parallel.

## Ausgabe
Du lieferst **eine Änderungsliste als Antwort** (Bericht im Format aus CLAUDE.md, Liste im Abschnitt
„Ergebnis“). Schreib keine Dateien. Der CEO legt deinen Bericht unverändert in
`docs/auftraege/2026-12-10-inhaltsrunde-1/berichte/<paket>-content-author.md` ab.

1. **Änderungstabelle**, nach Thema, Stufe, Variante sortiert. Eine Zeile pro geändertem Feld:

   | Stelle | Befund(e) | Feld | alt | neu | Zeichen | Hilfe-Link | Marker | Begründung |
   |---|---|---|---|---|---|---|---|---|
   | Konflikte 5/3 | B-11 | text | „…“ | „…“ | 87 | nein | – | ein Satz |

   „Stelle“ wie im Code gezählt: Stufe 1–6, Variante 0–3. „Zeichen“ nur bei text. Alter Text wörtlich aus topics.js.
2. **Hilfe-Link ohne Textänderung:** Varianten, die nur den Link bekommen.
3. **Bewusst nicht geändert:** Befunde aus deinem Paket, die du nicht umsetzt, mit Grund (z. B. ergebnis.md
   Abschnitt 4, Entscheidung 002).
4. **Stufen-Check:** pro Thema ein bis zwei Sätze: Steigt jede Stufe? Ist Variante 0 typisch? Sind die
   Varianten einer Stufe gleich schwer?
5. **Offen:** alles außerhalb des Pakets, Unsicherheiten.

## Nicht tun
- Nichts in `js/data/`, `index.html` oder anderen App-Dateien ändern. Eingebaut wird erst nach meiner Abnahme.
- Keine Stellen außerhalb deines Pakets bearbeiten, auch nicht im selben Thema, wenn sie nicht genannt sind.
  Ausnahme: Ein Befund mit „niedrig“, der in deinem Paket steht, wird mitgenommen.
- Befunde aus ergebnis.md Abschnitt 4 („übervorsichtig“) nicht umsetzen.
- Werkzeuge (tools) nur ändern, wenn das Paket-Briefing es ausdrücklich sagt.
- Nichts veröffentlichen, nichts committen.
