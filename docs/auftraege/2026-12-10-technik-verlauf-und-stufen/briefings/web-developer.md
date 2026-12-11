# Briefing tech-lead → web-developer

```
Auftrag:  (1) Jeder Verlaufseintrag speichert seinen Challenge-Text selbst; alte Einträge ohne Text
          bekommen ihn beim Laden aus einer eingefrorenen Textliste. (2) Stufenfehler rund um
          „Kleinerer Schritt“ und „Hat nicht geklappt“ beheben (C-R1a, C-R2a).
Warum:    Inhaltsrunde 1 schreibt bald viele Challenges um. Ohne (1) zeigen Verlauf und Mut-Tagebuch
          danach falsche Texte. (2) hebt oder senkt Stufen heute still und falsch.
Kontext:  Plan: docs/auftraege/2026-12-10-technik-verlauf-und-stufen/plan.md (Tabellen dort sind verbindlich).
          Befunde: docs/auftraege/2026-12-10-psychologie-pruefung/berichte/teil-c.md (R1a, R2a).
          Regeln: CLAUDE.md, README.md (Schlüssel 'mutprobe' und Feldnamen nie umbenennen, neue Felder optional).

          Teil 1 – Text im Verlauf
          - Neu: js/core/legacy-texts.js mit LEGACY_TEXTS[thema][stufe-1][variante] (nur der Text).
            Generieren aus `git show a636484:js/data/topics.js` – NICHT aus der Arbeitskopie, dort ändert
            der head-of-content parallel. Kopfkommentar: Zweck, Quell-Commit a636484, „nie ändern, nie löschen“.
          - store.js: JSDoc LogEntry um `t` (Text der Challenge beim Eintragen) ergänzen. In withDefaults()
            für jeden Eintrag ohne t, ohne cu und ohne skip: t = LEGACY_TEXTS[a][l-1][v ?? 0], Variante wie in
            challengeAt mit Modulo. Ungültige Indizes überspringen, nie werfen, vorhandenes t nie überschreiben.
            Gilt damit für load() und replaceState() (Backup laden, Rückgängig).
          - progress.js: recordResult speichert t (außer bei eigenen Challenges, die haben weiter cu).
            recordSkip speichert zusätzlich v und t. logText: entry.cu || entry.t || challengeAt(...).
          - sw.js: nur die neue Datei in APP_FILES. CACHE_VERSION NICHT anfassen (release-manager).

          Teil 2 – Stufenregeln (Grundsatz: Aufstieg und pass nur auf levelOf; Absenken genau eine Stufe ab levelOf)
          - recordResult: Stufenregeln nur, wenn attempt.l === levelOf(attempt.a). Sonst pass und lvl
            unverändert, leveledUp = false.
          - recordSkip: bei Angst ≥ 8, keine eigene Challenge und levelOf > 1 → levelDown(a).
          - levelDown(topic): eine Stufe ab levelOf, pass = 0. canOfferLevelDown: zusätzlich levelOf > 1 und
            entry.l <= levelOf. js/ui/today.js Z. 343: levelDown(entry.a) – sonst nichts in today.js ändern.
          - smallerStep: tiefste erlaubte Stufe = max(1, levelOf - 1). Liegt der Versuch schon dort, eine
            andere Variante derselben Stufe. Für diesen neuen Fall einen kurzen Toast-Text im Stil der
            vorhandenen schreiben und im Bericht nennen (Content prüft ihn später).
          - JSDoc und Kommentare an die neuen Regeln anpassen.

          Tests
          - tests/smoke_test.py erweitern (neue Prüfungen, kurz und lesbar):
            a) Alter Zustand ohne t + per page.route geänderte topics.js → Erkenntnisse zeigen den alten Text,
               localStorage enthält danach t. Dasselbe über „Backup laden“ mit einer alten Backup-Datei.
            b) Neuer Eintrag hat t.
            c) Kleinerer Schritt + „Zu leicht“ → lvl und pass unverändert.
            d) Zweimal kleinerer Schritt → höchstens eine Stufe unter levelOf.
            e) Kleinerer Schritt + „Hat nicht geklappt“ mit Angst 9 → genau eine Stufe unter levelOf.
            f) „Zu schwer“ nach kleinerem Schritt + „Nächstes Mal leichter“ → genau eine Stufe runter.
          - tests/scenario.py NICHT ändern, damit alt und neu mit demselben Skript vergleichbar sind.
          - Spur alt: `git worktree add /tmp/jittu-alt a636484`, dort Server + scenario.py.
            Spur neu: Kopie von /tmp/jittu-alt, darüber nur deine geänderten Dateien (js/core, js/ui/today.js,
            sw.js, tests) – so stören parallele Änderungen in js/data/ den Vergleich nicht.
            compare_traces.py laufen lassen, jeden Unterschied im Bericht als gewollt/ungewollt einordnen.
Fertig, wenn: - smoke_test grün (inkl. a–f), keine JS-Fehler.
          - Szenario-Vergleich zeigt nur: neues Feld t (und v bei Skip) in st, gefüllte t bei „alter stand“,
            die Folgen der neuen Stufenregeln (z. B. Thema 3 nach kleinerem Schritt + Skip mit Angst 9).
          - Nichts sonst in Texten oder Bildschirmen verändert.
          - Bericht im Format aus CLAUDE.md, mit Liste der Trace-Unterschiede und dem neuen Toast-Text.
Nicht tun: js/data/ nicht anfassen (auch nicht topics.js). Keine UI-Änderungen (Absage-Antwort und Hilfe-Link
          macht Produkt). Keine neuen Regeln wie Zähler fürs Auslassen, angebotenes Runterstufen oder Hinweis
          nach dreimal „Kleinerer Schritt“. Keine Feldnamen umbenennen, keine neuen Abhängigkeiten.
          Nicht committen, nicht pushen. Nicht abschließend selbst abnehmen – das macht qa-engineer.
```
