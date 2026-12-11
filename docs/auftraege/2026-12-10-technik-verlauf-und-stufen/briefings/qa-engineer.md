# Briefing tech-lead → qa-engineer

Erst starten, wenn der Bericht des web-developers vorliegt.

```
Auftrag:  Die Umsetzung „Verlauf speichert Text + Stufenfehler“ unabhängig prüfen und mit „bestanden“
          oder „nicht bestanden“ (mit Befunden) berichten.
Warum:    Fehler hier verfälschen Marcels und alle Nutzer-Verläufe dauerhaft oder verschieben Stufen still.
          Was einmal falsch migriert ist, lässt sich nicht zurückholen.
Kontext:  Plan (verbindlich): docs/auftraege/2026-12-10-technik-verlauf-und-stufen/plan.md
          Briefing web-developer: briefings/web-developer.md, sein Bericht: berichte/web-developer.md
          Befunde: docs/auftraege/2026-12-10-psychologie-pruefung/berichte/teil-c.md (R1a, R2a)
          Achtung: js/data/ wird parallel vom Content-Team geändert. Prüfe in eigenen Worktrees
          (alt = a636484, neu = a636484 + nur die geänderten Dateien aus js/core, js/ui, sw.js, tests).
Prüfen:   1. Eingefrorene Liste: js/core/legacy-texts.js selbst gegen `git show a636484:js/data/topics.js`
             vergleichen (eigenes Skript, alle 264 Texte, gleiche Reihenfolge). Kein einziger Unterschied erlaubt.
          2. Migration: alter Zustand ohne t (z. B. Beispiel aus tests/scenario.py „alter stand“) +
             geänderte topics.js (page.route) → Vergleiche und Mut-Tagebuch zeigen alte Texte, t steht danach
             im localStorage. Dasselbe über Backup laden. Vorhandenes t wird nie überschrieben. Einträge mit cu
             und Skip-Einträge bleiben unberührt. Kaputte Indizes (a/l/v außerhalb) → kein Absturz.
          3. Szenario „Nutzer überspringt ein Release“: Zustand aus alter Version, direkt neue Version mit
             geänderter topics.js laden → alte Texte bleiben.
          4. Stufenregeln (jeweils lvl und pass im localStorage prüfen):
             - kleinerer Schritt + „Zu leicht“ / „Passt“ / „Zu schwer“ → lvl und pass unverändert
             - zweimal kleinerer Schritt → nie tiefer als levelOf - 1; auf Stufe 1 bzw. 2 nur Variantenwechsel
             - kleinerer Schritt + Skip mit Angst ≥ 8 → genau eine Stufe runter, pass = 0
             - Skip mit Angst < 8 → nichts ändert sich
             - „Zu schwer“ (auch nach kleinerem Schritt) + „Nächstes Mal leichter“ → genau eine Stufe runter
             - normaler Weg unverändert: 2× Passt → hoch, Zu leicht → hoch, Stufe 6 bleibt 6, Stufe 1 bleibt 1
             - eigene Challenge ändert keine Stufe
          5. python3 tests/smoke_test.py grün. Szenario-Spur alt vs. neu selbst erzeugen und vergleichen;
             jeden Unterschied als gewollt (laut Plan) oder ungewollt einordnen.
          6. Code-Lesbarkeit kurz: JSDoc für t vorhanden, keine Feldnamen umbenannt, neue Datei in sw.js
             APP_FILES, CACHE_VERSION unverändert, nichts in js/data/ geändert (git diff).
Fertig, wenn: Bericht im Format aus CLAUDE.md mit klarem Urteil „bestanden“/„nicht bestanden“, Liste der
          Trace-Unterschiede mit Einordnung, und was nur im Chromium/Playwright getestet wurde (nicht am Handy).
Nicht tun: Keinen Code der App ändern; Fehler nur melden. Eigene Hilfsskripte nach /tmp, nicht ins Repo.
          Nicht committen, nicht veröffentlichen.
```
