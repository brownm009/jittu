# Briefing P7 – Rahmen-Texte (CALM_SENTENCES, FEARS, Text nach „Zu schwer“)

head-of-content → content-author, 10.12.2026. Zuerst `briefings/gemeinsam-content-author.md` lesen
(Regeln für Challenges gelten hier sinngemäß: kurz, locker, keine Versprechen).

Auftrag:  Neue Texte für die beruhigenden Sätze der 60-Sekunden-Hilfe, drei zusätzliche Befürchtungen und
          den Satz nach „Zu schwer“ als Änderungsliste alt → neu.
Warum:    Die Sätze versprechen einen Ausgang („zehn Sekunden komisch, dann vorbei“) und schwächen so den
          Vergleich vorher/nachher. Die wichtigste Befürchtung („man sieht mir die Nervosität an“) fehlt.
Kontext:  `docs/auftraege/2026-12-10-psychologie-pruefung/berichte/teil-c.md` Befunde C-R3a, C-R3b, C-R4 und
          Offen 3. Dateien (nur lesen): `js/data/texts.js` (CALM_SENTENCES Z. 30–36, FEARS Z. 5–11),
          `js/ui/today.js` Z. 170.

## Stellen
| Befund | Stelle | Was tun |
|---|---|---|
| C-R3a [mittel] | CALM_SENTENCES[2] | „Schlimmstenfalls ist es zehn Sekunden komisch …“ ersetzen durch einen Satz übers Aushalten (Vorschlag: „Auch wenn's komisch wird – du hältst das aus. Genau das testest du.“) |
| C-R3b | CALM_SENTENCES[0], [3] | Absolute Aussagen abschwächen („… meist weniger, als du denkst“). Keine Forschungsbehauptung wie „Das ist gut erforscht“ (sonst wartet es auf den fact-checker). |
| C-R3b | CALM_SENTENCES gesamt | Insgesamt mehr Sätze zum Testen und Aushalten als zum Beruhigen. Du darfst Sätze ersetzen und hinten anhängen (die Liste wird nicht gespeichert). Höchstens 7 Sätze. |
| C-R4 [mittel] | FEARS | **Nur hinten anhängen**, die fünf bestehenden bleiben wörtlich und in derselben Reihenfolge (der Index wird gespeichert). Drei neue: sinngemäß „Man sieht mir an, dass ich nervös bin“, „Jemand lacht über mich oder redet danach drüber“, „Die Person wird sauer“. Kurz wie die bestehenden. |
| Teil C Offen 3 | today.js Z. 170 | „War zu schwer? Kein Problem – kleinere Schritte bringen genauso viel.“ → ohne Versprechen (Vorschlag: „Kleinere Schritte sind auch Fortschritt.“) |

Ausgabe: wie im gemeinsamen Teil, Spalte „Stelle“ = Datei + Konstante + Index bzw. Zeile. Stufen-Check entfällt.

Fertig, wenn: alle Stellen oben in der Liste, FEARS-Reihenfolge unverändert mit genau drei neuen Einträgen
          am Ende, Lieferung als Antwort.
Nicht tun: Keine Dateien ändern. Kein Code (z. B. welcher Satz wann gezeigt wird, C-R3c/C-R3d ist Technik
          bzw. Fachperson). Intro-Texte nicht (P8).
