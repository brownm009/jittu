# Spec: Absage zählt als Erfolg, Hilfe sichtbarer

| | |
|---|---|
| **Status** | Entwurf · wartet auf Mockup und Freigabe durch Marcel |
| **Autor** | head-of-product · 10.12.2026 |
| **Auftrag** | [2026-12-10-absage-und-hilfe](../auftraege/2026-12-10-absage-und-hilfe/auftrag.md) |
| **Grundlage** | [ergebnis.md](../auftraege/2026-12-10-psychologie-pruefung/ergebnis.md) Abschnitte 5 und 6 (B-16, C-R5a, C-R5b), Entscheidungen [001](../entscheidungen/001-vorsichts-regel.md), [002](../entscheidungen/002-dating.md) |
| **Mockup** | `docs/design/absage-und-hilfe.html` (in Arbeit, ux-designer) |

Drei Teile, die einzeln gebaut werden können:

| Teil | Befund | Vor dem Launch? |
|---|---|---|
| **A** Antwort „Absage bekommen“ | B-16 [m, Muss] | ja |
| **B** Hilfe-Karte leichter erreichbar + Link bei Krisen-Challenges | C-R5a [m, Muss], Entscheidung 001 | ja |
| **C** Einmaliger Hinweis bei dauerhaft schwerem Verlauf | C-R5b | bauen ja, **einschalten erst nach Fachperson** (siehe Offen) |

---

## Teil A – „Gefragt, Absage bekommen“ zählt als geschafft

### Problem

Viele Challenges hängen an der Antwort einer anderen Person (Einladung, Frage, Bitte – B-16, A-5, A-22,
C-G4, C-G7, C-T7). Wer gefragt hat und ein Nein bekommt, hat die Übung gemacht. Heute gibt es dafür
keinen passenden Knopf:

- Drückt man **„Hat heute nicht geklappt“**, wird ein `skip`-Eintrag gespeichert. Das zählt nicht fürs
  Wochenziel, nicht für Wissenskarten und bei Nervosität ≥ 8 **senkt es die Stufe automatisch**
  (`recordSkip`, `FEAR_THRESHOLD_FOR_LEVEL_DOWN`). Die App bestraft also genau den Mut, den sie üben will.
- Drückt man **„Gemacht – eintragen“**, zählt es zwar, aber das Ergebnis sagt nichts über die Absage.
  Der Vergleichstext („Dein Kopf hat um X Punkte übertrieben“) wirkt nach einer Absage schief.

### Lösung

1. **Hinweis in Schritt 2 („go“)**: unter den Knöpfen eine ruhige Zeile, bevor jemand „Hat heute nicht
   geklappt“ wählt. Entwurf: *„Gefragt und ein Nein bekommen? Das zählt als gemacht.“*
   Gilt für alle Challenges (es gibt kein Merkmal „hängt an Zusage“ im Inhalt; das wäre Overengineering).
2. **Neue, optionale Antwort in Schritt 3 („post“)**: ein einzelner Umschalt-Chip
   *„Ich hab ein Nein / eine Absage bekommen“* direkt unter „Wie lief's?“. Nicht Pflicht; die drei
   Pflichtfragen bleiben unverändert.
3. **Ergebnis („done“) nach Absage**: Balken Erwartet/Wirklich bleiben. Darunter statt bzw. zusätzlich
   zum Verdict ein ruhiger Satz in Glut-freier Fläche (calm). Entwurf, Wortlaut liefert der Content:
   *„Du hast gefragt – das war die Übung. Die Antwort liegt nicht bei dir.“*
   (angelehnt an die Standardformel aus ergebnis.md 2.6, damit Tipps und Ergebnis gleich klingen).
4. **Toast nach dem Speichern** bei Absage: *„Eingetragen. Gefragt ist gefragt.“* (Entwurf).

### Fachlogik

- Eintrag ist ein **normaler, abgeschlossener Eintrag** (kein `skip`). Zählt fürs Wochenziel, für
  Wissenskarten, für die Leiter-Varianten-Rotation und in „Challenges geschafft“.
- Die Stufenregel läuft wie immer über „Wie schwer war die Stufe?“ (`hard`). **Eine Absage selbst
  ändert nie die Stufe** – weder rauf noch runter.
- „Befürchtung eingetreten?“ wird nicht automatisch ausgefüllt. Wer „Ich werde abgelehnt“ befürchtet
  hat und ein Nein bekam, beantwortet das ehrlich selbst. Das ist gewollt: Die Statistik bleibt wahr,
  und der Ergebnissatz rahmt es ein.
- Eigene Challenges: Chip wird ebenfalls angezeigt (Stufe ändert sich dort ohnehin nicht).

### Datenformat (nur optional, nichts umbenennen)

| Wo | Feld | Bedeutung | Alt-Daten |
|---|---|---|---|
| `LogEntry` | `ab?: 1` | Absage bekommen | fehlt = keine Absage; alte Einträge und Backups bleiben gültig |

Feldname ist ein Vorschlag; Tech Lead entscheidet. `recordResult` bekommt das Feld zusätzlich
durchgereicht. Keine Migration nötig.

### Abnahmekriterien

- [ ] In Schritt 2 steht der Hinweis sichtbar, ohne dass man scrollen oder etwas aufklappen muss (390 px).
- [ ] In Schritt 3 gibt es den Chip; er ist optional, „Speichern“ wird nicht davon abhängig.
- [ ] Gespeicherter Eintrag mit Chip: `ab: 1`, kein `skip`; ohne Chip: kein `ab`-Feld.
- [ ] Absage + Nervosität vorher 10 + „Passt“ → Stufe bleibt, `pass` +1 (wie ohne Absage).
- [ ] Absage + „Zu leicht“ → Stufe steigt (wie ohne Absage). Absage + „Zu schwer“ → nur das bekannte
      Angebot „Nächstes Mal eine Stufe leichter“, keine automatische Senkung.
- [ ] Absage-Eintrag zählt in Wochenring, Wochentagen, Wissenskarten und „Challenges geschafft“.
- [ ] Ergebnis-Karte zeigt den Absage-Satz; ohne Absage bleibt sie wie bisher.
- [ ] Backup-Import einer alten Datei ohne `ab` funktioniert; Export enthält `ab`.
- [ ] `python3 tests/smoke_test.py` grün; QA prüft unabhängig.

---

## Teil B – Hilfe leichter erreichbar

### Problem

Die Hilfe-Karte (147) steht ganz unten im Segment „Fakten“ im Tab „Wissen“, hinter allen Wissenskarten.
Wer sie braucht, findet sie kaum (C-R5a). Challenges, bei denen jemand Schweres hören oder erzählen
könnte, haben keinen Hinweis (Entscheidung 001: Hilfe zentral als Link, nicht 147 in vielen Tipps).

### Lösung

**B1 – Hilfe-Karte nach oben und verlinkbar**
- Die Hilfe-Karte steht im Segment „Fakten“ **ganz oben**, vor „Intro nochmal ansehen“ und den Wissenskarten.
- Sie bekommt einen festen Anker (z. B. `id="hilfe"`), damit Links direkt dorthin springen.
- Nummern sind **antippbar** (`tel:`), Touch-Ziel ≥ 44 px. Layout muss 1 bis 4 Nummern tragen, weil der
  fact-checker noch klärt, welche dazukommen (147, ggf. 142 ab 18, 116 111 DE, Notruf 112/144).
- Ruhige calm-Fläche wie bisher, keine Glut, keine Warnfarbe, kein Icon-Drama.

**B2 – Kurzer Einstieg im Tab „Wissen“** (Variante für das Mockup, siehe Offen)
- Eine dezente Zeile oberhalb des Umschalters Werkzeuge/Fakten: *„Wenn's dir grad nicht gut geht → Hilfe“*.
  Sichtbar in beiden Segmenten; Tippen öffnet „Fakten“ und springt zur Karte.
- Der ux-designer zeigt B1 allein und B1 + B2; Marcel wählt.

**B3 – Zeile im Intro, Folie 5**
- Eine kleine Zeile unten auf Folie 5 (zusammen mit „ersetzt keine Therapie“, C-R6d). Entwurf:
  *„Jittu ersetzt keine Therapie. Wenn's dir schlecht geht: Rat auf Draht, 147 – anonym und gratis.“*
- Wortlaut und Nummern liefert der Content nach fact-check; das Mockup zeigt nur Platz und Stil.

**B4 – Link bei Challenges mit Krisenbezug**
- Unter dem Tipp auf der Challenge-Karte eine dezente Textzeile als Link:
  *„Wenn's ernst wird → Hilfe“* (Entwurf). Sichtbar in allen Schritten (pre, go, post, done), weil der
  Kopf der Karte überall gleich ist – gerade nach der Challenge („done“) ist sie relevant.
- Tippen wechselt zu Wissen → Fakten, scrollt zur Hilfe-Karte und setzt den Fokus darauf. Die laufende
  Challenge bleibt gespeichert; zurück über den Tab „Heute“.
- Welche Challenges: Der Content markiert sie im Inhalt (Kandidaten laut Prüfung: Konflikte 5/3, 6/1;
  Freundschaften 6/1, 6/3; Zuhören 4/3, 5/1, 6/0; Tiefgang laut C-T1/C-T5/C-T12; Erzählen 5/3 A-27).
  Eigene Challenges bekommen den Link nie.

### Datenformat

| Wo | Feld | Bedeutung |
|---|---|---|
| Challenge-Objekt in `js/data/topics.js` | `help?: 1` | Link „Wenn's ernst wird“ zeigen |

Das ist Inhalt, nicht gespeicherte Nutzerdaten – keine Migration. Content setzt das Feld, Technik rendert.
Achtung: Position der Varianten nicht umstellen (Regel aus Inhaltsrunde 1).

### Abnahmekriterien

- [ ] Wissen → Fakten: Hilfe-Karte ist das erste Element; auf 390 px ohne Scrollen sichtbar.
- [ ] Jede Nummer ist ein `tel:`-Link mit ≥ 44 px Höhe und verständlichem Screenreader-Text
      (z. B. „Rat auf Draht anrufen, 147“).
- [ ] Challenge mit `help: 1` zeigt den Link in allen Schritten; ohne `help` und bei eigenen Challenges nie.
- [ ] Link führt zu Wissen → Fakten, Hilfe-Karte im Blick, Fokus auf der Karte; `state.cur` unverändert.
- [ ] Intro-Folie 5 zeigt die Hilfe-Zeile, ohne dass die Folie auf 320 px Breite scrollt.
- [ ] Kontraste ≥ 4,5:1 hell und dunkel; keine Emojis, keine Verläufe.

---

## Teil C – Einmaliger Hinweis bei dauerhaft schwerem Verlauf

### Problem

Wenn jemand über Wochen fast nur schwere Erfahrungen einträgt, kann mehr dahinter sein als Nervosität.
Die App bemerkt das heute nicht (C-R5b). Gleichzeitig darf sie nicht diagnostizieren, nicht nerven und
nichts nach außen melden.

### Lösung

- Nach dem Speichern eines Ergebnisses oder nach „Hat heute nicht geklappt“ prüft die App **lokal** den
  Verlauf. Trifft die Bedingung zu und wurde der Hinweis noch nie gezeigt, erscheint **einmal** eine
  ruhige Karte unter der Challenge-Karte (nicht als Pop-up, nicht während Schritt 2).
- Entwurf: *„Ist grad viel los bei dir? Manchmal steckt mehr dahinter als Nervosität – und dafür gibt's
  Leute, die sich auskennen.“* Knöpfe: **„Hilfe ansehen“** (→ Hilfe-Karte) und **„Passt, danke“**
  (schließt). Beide gelten als „gesehen“.
- Kein Zähler, kein Wort wie „Krise“, „Störung“, „auffällig“. Keine Wiederholung als Dauerbanner.

### Bedingung – **einstellbare Annahme, nicht final**

Die Schwellen klärt die Fachperson (Entscheidung 6.3 noch offen). Bis dahin gelten Platzhalter, die an
**einer** Stelle als Konstanten stehen, damit man sie ohne Umbau ändern kann:

| Konstante (Vorschlag) | Platzhalter | Bedeutung |
|---|---|---|
| `HINT_WINDOW_DAYS` | 21 | betrachteter Zeitraum |
| `HINT_MIN_ENTRIES` | 6 | so viele Einträge (gemacht + nicht geklappt) mindestens im Zeitraum |
| `HINT_HEAVY_SHARE` | 0,7 | Anteil „schwerer“ Einträge, ab dem der Hinweis kommt |
| „schwer“ heißt | — | `real ≥ 8` **oder** `rat = Unangenehm` **oder** `skip` mit `fear ≥ 8` |
| `HINT_REPEAT_DAYS` | `null` | `null` = nur einmal je Gerät; Zahl = frühestens nach so vielen Tagen erneut |
| `HINT_ENABLED` | `false` | eingeschaltet erst nach Freigabe (siehe Offen) |

Absage-Einträge (`ab: 1`) zählen **nicht** automatisch als schwer – eine Absage ist kein Warnsignal.

### Datenformat

| Wo | Feld | Bedeutung |
|---|---|---|
| `State` | `hh?: string` | Tag („JJJJ-MM-TT“), an dem der Hinweis gezeigt wurde |

Nur dieses Datum wird gespeichert, keine Begründung, keine Werte. Alles bleibt auf dem Gerät.

### Abnahmekriterien

- [ ] Mit `HINT_ENABLED = false` ist nichts sichtbar und nichts gespeichert.
- [ ] Mit eingeschaltetem Schalter: Testverlauf, der die Bedingung erfüllt → Hinweis erscheint genau
      einmal; nach „Passt, danke“ oder „Hilfe ansehen“ ist `hh` gesetzt und er kommt nicht wieder
      (bei `HINT_REPEAT_DAYS = null`).
- [ ] Verlauf knapp unter der Schwelle → kein Hinweis. Weniger als `HINT_MIN_ENTRIES` → kein Hinweis.
- [ ] Der Hinweis erscheint nie in Schritt 1–3, nur nach dem Speichern bzw. nach „nicht geklappt“.
- [ ] Alle Schwellen stehen als benannte Konstanten an einer Stelle.

---

## Nutzerwege

**Absage:** Heute → Challenge „Lad jemanden ein …“ → Nervosität 8 → Schritt 2: liest „Gefragt und ein
Nein bekommen? Das zählt als gemacht.“ → „Gemacht – eintragen“ → Schritt 3: Werte + Chip „Absage bekommen“
→ Speichern → Toast „Eingetragen. Gefragt ist gefragt.“ → Ergebnis mit Absage-Satz → Wochenring +1.

**Hilfe aus einer Challenge:** Challenge „Sei für jemanden da, dem es nicht gut geht“ → nach dem Gespräch
„Wenn's ernst wird → Hilfe“ → Wissen/Fakten, Hilfe-Karte oben → tippt 147 → Telefon-App. Zurück über
Tab „Heute“: Challenge steht noch da.

**Hilfe ohne Challenge:** Tab Wissen → (Variante B2: Zeile „Wenn's dir grad nicht gut geht → Hilfe“)
→ Fakten → Hilfe-Karte oben.

**Schwerer Verlauf:** dritte Woche, viele 9er und „Unangenehm“ → nach dem Speichern ruhige Karte unter
dem Ergebnis → „Hilfe ansehen“ oder „Passt, danke“ → nie wieder (Platzhalter-Regel).

## Bewusst nicht gebaut

- **Kein Merkmal „hängt an Zusage“** pro Challenge; der Absage-Hinweis gilt überall.
- **Keine automatische Antwort** auf „Befürchtung eingetreten“ bei Absage.
- **Keine eigene Absage-Statistik** in „Erkenntnisse“ (z. B. „X Absagen überstanden“). Kann nach dem
  Launch kommen, wenn Nutzer danach fragen; jetzt wäre es Scope-Zuwachs.
- **Keine 147 in einzelnen Tipps** (Entscheidung 001).
- **Kein Hilfe-Knopf in der Tab-Bar** und kein Dauer-Banner: wirkt dramatisch, frisst Platz.
- **Kein Senden, Melden oder Benachrichtigen** – weder an Eltern noch an uns. Kein Tracking, kein Server.
- **Keine Diagnose-Sprache**, kein Fragebogen, kein Stimmungs-Score.
- **Keine Änderung an „Hat heute nicht geklappt“** selbst (Rückstufungslogik gehört zu C-R1b, offen bis Fachperson).

## Offene Annahmen und Abhängigkeiten

1. **Schwellen Teil C**: Platzhalter, Fachperson klärt. Ob Teil C vor dem Launch eingeschaltet wird, entscheidet Marcel.
2. **Texte**: alle Sätze hier sind Entwürfe; Wortlaut liefert der content-author (Abnahme psychology-advisor).
3. **Nummern**: welche zusätzlich zu 147 (fact-checker, ergebnis.md Abschnitt 5).
4. **Krisen-Liste**: welche Challenges `help: 1` bekommen, entscheidet der Content in Inhaltsrunde 1.
5. **Reihenfolge Technik**: Teil A ändert `recordResult` und `postHtml`/`doneHtml`. Die Technik baut parallel
   an `progress.js` (C-R1a, C-R2a, Text im Verlauf). Teil A erst nach diesem Release umsetzen.
6. **CSS-Klasse `.help`** ist doppelt belegt (60-Sek.-Hilfe und `.fact.help`). Beim Bau sauber trennen.
