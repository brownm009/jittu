# Vorlage – Nachprüfung durch den psychology-advisor (je Paket)

head-of-content → psychology-advisor. Pro Paket eine Kopie: Platzhalter `<…>` ersetzen und als
`briefings/<paket>-psychology-advisor.md` ablegen. Startet, sobald `berichte/<paket>-content-author.md` liegt.
Pakete können parallel geprüft werden.

---

Auftrag:  Die Änderungsliste von Paket <Pn – Themen> fachlich prüfen und pro Zeile freigeben oder mit
          konkretem Gegenvorschlag zurückgeben.
Warum:    Die neuen Texte sollen die Befunde der psychologischen Prüfung wirklich lösen, ohne neue Probleme
          zu machen. Erst danach prüft der fact-checker (falls nötig) und ich nehme ab.
Kontext:  - Zu prüfen: `docs/auftraege/2026-12-10-inhaltsrunde-1/berichte/<pn>-content-author.md`
          - Auftrag an den Autor: `briefings/gemeinsam-content-author.md` (Regeln, Hausformeln H1–H4) und
            `briefings/<pn-datei>.md` (Stellen)
          - Ursprüngliche Befunde: `docs/auftraege/2026-12-10-psychologie-pruefung/berichte/<teil-a|b|c>.md`,
            Einordnung in `ergebnis.md` Abschnitte 2–4
          - Prüffragen A–E und „So läuft die App“: `docs/auftraege/2026-12-10-psychologie-pruefung/briefings/gemeinsam.md`
          - Entscheidungen `docs/entscheidungen/001–003`
          - Aktueller Stand: `js/data/topics.js` (nur lesen)

## Prüffragen pro Zeile
1. **Gelöst?** Ist der Befund, auf den sich die Zeile bezieht, behoben?
2. **Neu entstanden?** Prüffragen A–E auf den neuen Text inkl. Tipp: Stufe passend, Variante 0 typisch,
   Befürchtung überprüfbar, keine Stütze auf hohen Stufen, Erfolg hängt am eigenen Tun, kein Bloßstellen,
   sicher nach 001, keine Date-Aufgabe nach 002.
3. **Hausformeln:** H1–H4 wörtlich und nur dort, wo sie hingehören (nicht inflationär)?
4. **Hilfe-Link:** an den richtigen Stellen, nirgends zu viel? Keine Nummern im Tipp.
5. **[Fachperson]-Zeilen:** Ist der vorläufige Text vertretbar, bis eine Psychologin entscheidet?

Dazu einmal pro Thema: **Stufen-Check** über alle 24 Varianten mit dem neuen Stand (steigt jede Stufe,
Varianten einer Stufe gleich schwer, Stufe 1 bei starker Angst schaffbar).

## Ausgabe
Bericht im Format aus CLAUDE.md **als Antwort** (der CEO legt ihn als
`berichte/<pn>-psychology-advisor.md` ab). Im Abschnitt „Ergebnis“:

| Stelle | Feld | Urteil (ok / nachbessern / ablehnen) | Grund | Gegenvorschlag (fertiger Text, ≤ 110 Zeichen bei text) |

Danach: Stufen-Check pro Thema, dann „Für den fact-checker“: Zeilen mit [FC] oder neuen Sachbehauptungen.
Nur Probleme ausführlich, „ok“-Zeilen ohne Begründung.

Fertig, wenn: jede Zeile der Änderungsliste ein Urteil hat und der Stufen-Check vorliegt.
Nicht tun: Keine Dateien ändern. Keine Stellen außerhalb der Änderungsliste neu befunden (höchstens unter
          „Offen“). Befunde aus ergebnis.md Abschnitt 4 nicht wieder aufmachen. Größere Fachfragen als
          „mit Psychologin klären“ markieren, nicht selbst entscheiden.
