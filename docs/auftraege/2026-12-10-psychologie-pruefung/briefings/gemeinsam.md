# Gemeinsamer Teil der Briefings (head-of-content → psychology-advisor)

Warum:    Jittu ist eine App für graduierte Exposition bei 15- bis 20-Jährigen (DACH). Vor dem
          Store-Launch (Feb./März 2027) hat noch niemand mit verhaltenstherapeutischem Blick
          geprüft, ob Stufung, Druck und Sicherheit der Challenges stimmen. Deine Befunde gehen
          an den content-author, der dann umschreibt.

Kontext:
- Repo: /home/claude/jittu. Datei: js/data/topics.js. Jedes Thema hat 6 Stufen (levels), jede
  Stufe 4 Varianten. Jede Variante besteht aus text (die Challenge) und tip. Zählweise in
  deinem Bericht: Stufe 1–6, Variante 0–3 (so wie im Code-Index). Die Werkzeuge (tools)
  gehören NICHT zum Auftrag.
- Die Inhalte wurden heute schon einmal überarbeitet: Solo-Aufgaben, Dubletten und nicht
  heute machbare Situationen wurden ersetzt. Geltende Regeln für Challenges: echte Person,
  heute machbar, konkret, ein Satz in Du-Form mit höchstens 110 Zeichen, sicher für
  Jugendliche (keine Treffen mit Fremden an privaten Orten, kein Alkohol, kein Dating,
  niemanden bloßstellen), lockerer österreichischer Ton, nicht cringe.
- So läuft die App (Logik in js/core/progress.js):
  1. Einstufung: Pro Thema liest man Variante 0 von Stufe 2, 4 und 6 und antwortet mit
     „Easy / Geht so / Eher nicht“. Daraus ergibt sich die Startstufe.
  2. Täglich wählt man selbst aus 4–6 Vorschlägen (pickOptions). Mehrere Varianten
     DERSELBEN Stufe stehen dabei nebeneinander.
  3. Vorher schätzt man die Nervosität (0–10) und eine Befürchtung (js/data/texts.js,
     FEARS). Dann macht man die Challenge, trägt die echte Nervosität ein und vergleicht.
  4. Stufenregeln: 1× „Zu leicht“ → Stufe hoch. 2× „Passt“ → Stufe hoch. „Zu schwer“ →
     Zähler zurück und Angebot, eine Stufe tiefer zu gehen. „Hat nicht geklappt“ bei
     vorheriger Nervosität ≥ 8 → Stufe runter.
  5. Hilfen während der Challenge: „Kleinerer Schritt“ (springt auf Variante 0 der Stufe
     darunter, auf Stufe 1 auf eine andere Variante) und die 60-Sekunden-Hilfe (Atmen →
     erster Satz → beruhigender Satz, js/ui/help.js und CALM_SENTENCES in texts.js).
  6. Im Bereich „Wissen“ steht eine Hilfe-Karte mit Rat auf Draht 147 (js/ui/knowledge.js).
  → Wichtig: Variante 0 jeder Stufe ist zugleich Einstufungsfrage (Stufe 2/4/6) und Ziel von
    „Kleinerer Schritt“. Sie sollte deshalb die typischste Variante der Stufe sein, nicht die
    schwerste oder leichteste.

Prüffragen – für jede Challenge inkl. Tipp:
  A Stufung
    A1 Ist jede Stufe spürbar schwerer als die vorige? Wo ist ein Sprung zu groß (v. a. 3→4
       und 5→6) oder gibt es keinen echten Anstieg?
    A2 Sind die 4 Varianten einer Stufe ungefähr gleich schwer? Wenn nicht: welche gehört
       eine Stufe höher oder tiefer?
    A3 Ist Variante 0 repräsentativ für ihre Stufe?
    A4 Ist Stufe 1 auch für jemanden mit starker sozialer Angst schaffbar?
  B Expositionslogik
    B1 Entsteht eine echte, überprüfbare Befürchtung, die man danach mit der Realität
       vergleichen kann?
    B2 Dauert die Situation lang genug, um etwas zu erleben, oder wird sie nur „abgehakt“?
    B3 Fördert der Tipp Sicherheitsverhalten oder Vermeidung (Fluchtweg, auswendig gelernte
       Sätze, Blick vermeiden)? Auf niedrigen Stufen ist eine Stütze okay, auf hohen sollte
       sie wegfallen.
    B4 Hängt Erfolg vom eigenen Tun ab oder von der Reaktion anderer?
  C Druck und Scham
    C1 Wo stecken Leistungsdruck, Perfektionsansprüche oder abwertende Formulierungen?
    C2 Wo könnte sich jemand vor Gleichaltrigen bloßstellen, oder wird jemand anderes
       bloßgestellt?
  D Sicherheit
    D1 Risiken für Minderjährige: Fremde, private Orte, Abende allein, Online-Kontakt,
       Alkohol, Dating, Geld?
    D2 Kann die Challenge eskalieren (Autoritätspersonen, Eltern, aggressive Personen)? Wo
       bräuchte es „nur wenn es sicher ist“?
    D3 Zu weitgehende Selbstoffenbarung oder Weitergabe von Geheimnissen anderer?
  E Krisen
    E1 Berührt eine Challenge belastende Themen, bei denen ein dezenter Hinweis auf Hilfe
       (147) sinnvoll wäre, ohne zu dramatisieren?

Ausgabeformat (im Abschnitt „Ergebnis“ deines Berichts):
1. Abdeckung pro Thema: „Thema X: 24/24 geprüft, n Befunde“ + ein Satz zur Steigerung.
2. Befundtabelle: | Nr | Thema | Stufe | Variante | Prüffrage | Problem | Schwere | Vorschlag |
   Schwere: hoch = Sicherheitsrisiko oder kann beschämen/schaden (muss vor Launch weg);
   mittel = Stufung oder Expositionslogik deutlich falsch (sollte vor Launch weg);
   niedrig = Formulierung/Feinschliff.
   Vorschlag: Richtung, gern mit Formulierungsbeispiel. Fertige Texte schreibt der content-author.
3. Fachlich Unsicheres mit „mit Psychologin klären“ markieren. Forschung nur mit Quelle.
Nur Probleme auflisten, keine Lobzeilen. Berichtsformat aus CLAUDE.md (Ergebnis, Geändert,
Geprüft, Offen).

Nicht tun: keine Dateien ändern. Werkzeuge und Wissenskarten nicht prüfen, keine Themen
außerhalb deines Teils. Reihenfolge von Themen, Stufen, Varianten nie umstellen (Austausch
innerhalb derselben Position ist erlaubt). Sonstiges unter „Offen“.
