# Briefing head-of-product → accessibility-specialist

Start erst, wenn der ux-designer `docs/design/absage-und-hilfe.html` geliefert hat.

```
Auftrag:  Das Mockup docs/design/absage-und-hilfe.html auf Barrierefreiheit prüfen und eine Mängelliste
          mit Screen/Element und konkretem Vorschlag liefern.

Warum:    Hilfe-Elemente müssen auch für Menschen mit Screenreader, großer Schrift oder schwachem Kontrast
          sofort auffindbar und bedienbar sein – gerade wenn es jemandem schlecht geht.

Kontext:  - Lesen: CLAUDE.md, docs/specs/absage-und-hilfe.md (Abnahmekriterien), das Mockup, css/styles.css.
          - Schwerpunkte:
            1. Kontrast hell und dunkel: Text ≥ 4,5:1, Bedienelemente/Chip-Rand ≥ 3:1. Besonders calm-ink auf
               calm-tint (Hilfe-Karte, Absage-Satz, Verlaufs-Hinweis), muted-Text der Hinweiszeilen,
               Intro-Folie 5 (fester dunkler Hintergrund #131416).
            2. Touch-Ziele ≥ 44 px: Link „Wenn's ernst wird → Hilfe“, tel:-Nummern, Absage-Chip, Zeile über
               dem Umschalter (Variante B2).
            3. Screenreader: Name der tel:-Links (Organisation + Nummer + „anrufen“), Chip mit aria-pressed,
               Link-Text verständlich ohne Pfeil-Zeichen, sinnvolle Lesereihenfolge. Empfehlung, ob der
               Verlaufs-Hinweis (Teil C) eine Rolle/Live-Region braucht oder bewusst still erscheint.
            4. Fokus: Wohin der Fokus nach Tippen auf „Hilfe“ springen soll (Spec: auf die Hilfe-Karte) –
               als Vorgabe für die Technik formulieren.
            5. 200 % Systemschrift und 320 px Breite: nichts abgeschnitten, kein waagrechtes Scrollen,
               Hilfe-Karte mit 4 Nummern bleibt lesbar.
            6. prefers-reduced-motion, falls das Mockup Übergänge zeigt.

Fertig, wenn:
          - Mängelliste als Tabelle: Screen · Element · Problem · Messwert · Vorschlag · Schwere (hoch/mittel/niedrig).
          - Alle Kontraste der neuen Elemente mit Wert für hell und dunkel angegeben.
          - Ausdrücklich gesagt, was nur rechnerisch, was im Browser und was nicht geprüft wurde
            (z. B. echter Screenreader).

Nicht tun: Nichts selbst beheben, weder im Mockup noch im App-Code. Keine Designentscheidungen treffen
          (Variante B1/B2 nur aus Sicht Barrierefreiheit bewerten). Nicht committen.
```
