# Briefing P8 – Intro-Slides (erst nach dem fact-checker starten)

head-of-content → content-author, 10.12.2026. Zuerst `briefings/gemeinsam-content-author.md` lesen.

**Startbedingung:** Der Bericht des fact-checkers liegt in `berichte/fact-checker.md`. Lies ihn zuerst.
Zahlen und Quellen übernimmst du nur so, wie er sie bestätigt oder korrigiert hat.

Auftrag:  Neue Texte für die fünf Intro-Slides als Änderungsliste alt → neu, sachlich korrekt und ohne
          Ergebnisversprechen; dazu die passende Fakten-Karte in facts.js, falls der fact-checker dort
          etwas korrigiert.
Warum:    Slide 2 hat falsche Zahlen und macht Ablehnung zum Ausnahmefall; Slides 3–5 versprechen Wirkung.
          Wer dann doch abgewiesen wird, erlebt das als eigenes Versagen.
Kontext:  `docs/auftraege/2026-12-10-psychologie-pruefung/berichte/teil-c.md` Befunde C-R6a–d.
          Intro in `/home/claude/jittu/index.html` Z. 27–85 (nur lesen). Fakten-Karte zu Slide 1:
          `js/data/facts.js` Z. 8. Hilfe-Nummern und die Zeile „Hilfe: 147“ gestaltet Produkt (C-R5a);
          du lieferst nur den Satz „ersetzt keine Therapie“ für Slide 5.

## Stellen
| Befund | Stelle | Was tun |
|---|---|---|
| (fact-check) | Slide 1, Text + Quellenzeile; facts.js Z. 8 | „Bei Schüchternen ist die Lücke sogar größer“ nur, wenn bestätigt; sonst abschwächen oder streichen (an beiden Stellen gleich) |
| C-R6a [mittel] | Slide 2, Überschrift, Text, Quellenzeile | „jeder Vierte“ korrigieren; Satz ergänzen wie „Ein Nein kann trotzdem passieren – meist seltener, als du denkst.“ Überschrift „Abgewiesen wurde: niemand.“ nur, wenn sie mit Einschränkung haltbar ist. Die große „0“ (`id="zero"`) ist Teil der Animation: wenn du sie anders haben willst, unter „Offen“ (Technik). |
| C-R6b | Slide 3, Überschrift | „Deine Nervosität sieht man weniger, als du glaubst.“ (oder gleichwertig); Satz zum Experiment nur laut fact-checker |
| C-R6c | Slide 4, Text und letzte Station der Schleife | Kein „Angst wird kleiner“ / „schwarz auf weiß, dass dein Kopf übertreibt“ als Versprechen; Vorschlag: „… wie oft dein Kopf übertreibt – und dass du's auch aushältst, wenn nicht.“ |
| C-R6d | Slide 5, Text | „Gut 10 Wochen dranbleiben bringt am meisten“ nur mit Quelle laut fact-checker, sonst abschwächen; ein Satz „Jittu ersetzt keine Therapie.“ |

Ausgabe: wie im gemeinsamen Teil, Spalte „Stelle“ = Slide + Element (h2, p, small, Schleife). Stufen-Check
entfällt. Längen: ungefähr wie bisher, die Slides müssen auf 390 px ohne Scrollen passen.

Fertig, wenn: alle fünf Slides geprüft, jede Zahl mit Verweis auf die Zeile im fact-checker-Bericht,
          Lieferung als Antwort.
Nicht tun: Keine Dateien ändern, kein HTML/CSS-Umbau, keine neuen Slides. Hilfe-Nummern nicht selbst einbauen.
