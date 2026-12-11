# Briefing head-of-product → ux-designer

```
Auftrag:  Ein klickbares HTML-Mockup docs/design/absage-und-hilfe.html für die Spec
          docs/specs/absage-und-hilfe.md (Teile A, B, C), mobil 390 px, jeder Screen hell und dunkel.

Warum:    Wer gefragt und ein Nein bekommen hat, soll sich als erfolgreich erleben, nicht als gescheitert.
          Hilfe soll auffindbar sein, ohne zu dramatisieren. Marcel gibt erst nach dem Mockup frei.

Kontext:  - Zuerst lesen: CLAUDE.md, docs/specs/absage-und-hilfe.md, docs/entscheidungen/001.
          - Ist-Stand: css/styles.css (Tokens, Komponenten), index.html (Wissen-Tab, Intro-Folie 5),
            js/ui/today.js (goHtml, postHtml, doneHtml, headerHtml), js/ui/knowledge.js (HELP_CARD).
          - Bestehende Klassen wiederverwenden (.ch, .chip, .pred, .verdict, .fact.help, .seg, .tip, .small,
            .ghost, .go). Eine eigenständige HTML-Datei: CSS aus styles.css kopieren oder relativ
            einbinden (../../css/styles.css), kein JS nötig außer einem Umschalter hell/dunkel.
          - Hell und dunkel nebeneinander oder per Umschalter (data-theme="light"/"dark" auf :root).
          - Screens (je hell + dunkel):
            1. Schritt 2 (go) mit Hinweiszeile „Gefragt und ein Nein bekommen? Das zählt als gemacht.“
            2. Schritt 3 (post) mit optionalem Chip „Ich hab ein Nein / eine Absage bekommen“ –
               einmal nicht gewählt, einmal gewählt.
            3. Ergebnis (done) nach Absage, mit Absage-Satz in ruhiger calm-Fläche.
            4. Challenge-Karte mit Link „Wenn's ernst wird → Hilfe“ unter dem Tipp
               (Beispiel: Zuhören, Stufe 6, „Sei für jemanden da, dem es nicht gut geht“), Schritt go und done.
            5. Wissen → Fakten mit Hilfe-Karte ganz oben, Nummern antippbar.
               Zwei Varianten: B1 nur Karte oben · B1+B2 zusätzlich Zeile über dem Umschalter.
               Karte einmal mit 1 Nummer (147), einmal mit 4 Nummern (Platzhalter: 147, 142, 116 111, 112).
            6. Intro-Folie 5 (fester dunkler Intro-Hintergrund) mit der Hilfe-Zeile unten.
            7. Hinweis bei schwerem Verlauf (Teil C): ruhige Karte unter der Ergebnis-Karte,
               Knöpfe „Hilfe ansehen“ / „Passt, danke“.
          - Texte aus der Spec als Platzhalter übernehmen und sichtbar als „Entwurf“ kennzeichnen
            (z. B. eine Fußzeile pro Screen) – Wortlaut liefert der Content.
          - Unter jedem Screen 1–2 Sätze: was neu ist und warum so.

Fertig, wenn:
          - Datei docs/design/absage-und-hilfe.html öffnet lokal im Browser, alle 7 Screens hell und dunkel.
          - Nur Farben/Schriften aus den CSS-Variablen; Glut nur für die eine Hauptaktion pro Screen;
            Hilfe-Elemente in calm, nie in Glut oder error-Rot.
          - Keine Emojis, keine Verläufe, Touch-Ziele ≥ 44 px (auch Links und tel:-Nummern).
          - Bei 390 px kein waagrechtes Scrollen; Screen 5: Hilfe-Karte ohne Scrollen sichtbar.
          - Bericht nennt, welche B-Variante du empfiehlst und warum, und was nur im Browser angesehen wurde.

Nicht tun: Keinen App-Code ändern (js/, css/, index.html bleiben unberührt). Keine endgültigen Texte
          festlegen. Keine weiteren Features erfinden (z. B. Absage-Statistik, Hilfe-Tab) – Ideen unter „Offen“.
          Nicht committen.
```
