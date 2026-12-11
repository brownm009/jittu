# Technischer Plan: Verlauf absichern und Stufenfehler beheben

tech-lead, 10.12.2026. Grundlage: auftrag.md, ergebnis.md Abschnitt 5 (Punkte 1, 2, 7), teil-c.md R1a/R2a.

## Teil 1: Verlauf speichert den Text

### Entscheidung: eingefrorene Textliste + Migration beim Laden

Neue Einträge speichern ihren Text im neuen optionalen Feld `t`. Alte Einträge ohne `t` bekommen
ihren Text beim Laden aus einer **eingefrorenen Kopie der heutigen Challenge-Texte**
(`js/core/legacy-texts.js`), nicht aus `topics.js`.

**Begründung, warum nicht „Migration aus topics.js“ oder „Release-Reihenfolge“:**

- Der Service Worker lädt „zuerst Netz“ (`sw.js`). Wer die App zwischen zwei Releases nicht öffnet,
  überspringt das Zwischen-Release und bekommt direkt die neueste Version. Eine Migration, die beim
  Laden aus `topics.js` liest, würde bei diesem Nutzer schon die **neuen** Texte eintragen.
  Release-Reihenfolge allein (erst Technik, dann Inhalte) schützt nur Nutzer, die dazwischen die App
  öffnen. Das ist nicht zuverlässig.
- Die eingefrorene Liste ist unabhängig davon, wann ein Nutzer aktualisiert: Jeder Eintrag ohne `t`
  wurde zwingend von einer Version **ohne** `t`-Speicherung erzeugt, also mit genau den Texten, die
  heute live sind. Die Liste ist dieser Stand und ändert sich nie.
- Läuft in `withDefaults()` und greift damit auch bei `replaceState()`: alte Backup-Dateien, die
  irgendwann später geladen werden, bekommen ebenfalls die richtigen Texte.
- Die einzige Bedingung an die Release-Reihenfolge: **Kein geänderter Challenge-Text aus `topics.js`
  darf vor diesem Technik-Release live gehen.** Gleiches Release ist okay. Das gilt für den
  release-manager.

**Quelle der eingefrorenen Liste:** `git show a636484:js/data/topics.js` (= HEAD = origin/main =
live; `topics.js` ist seit f96bff1 unverändert). **Nicht** die Arbeitskopie – dort arbeitet der
head-of-content parallel. Commit-Hash steht im Dateikopf.

**Platz:** `js/core/` statt `js/data/`, weil es Teil der Migration ist (keine pflegbaren Inhalte) und
das Content-Team in `js/data/` arbeitet. Datei bleibt für immer (alte Backups).

### Änderungen

| Datei | Änderung |
|---|---|
| `js/core/legacy-texts.js` (neu) | `LEGACY_TEXTS[thema][stufe-1][variante]` = nur `text`, 11×6×4, generiert, Kopf: „nie ändern“ |
| `js/core/store.js` | JSDoc `LogEntry.t` ergänzen; in `withDefaults()` Einträge ohne `t`, ohne `cu`, ohne `skip` aus `LEGACY_TEXTS` ergänzen (idempotent, kaputte Indizes überspringen, nie vorhandenes `t` überschreiben) |
| `js/core/progress.js` | `recordResult` und `recordSkip` speichern `t` (und `v` beim Skip); `logText` = `entry.cu \|\| entry.t \|\| challengeAt(...)` |
| `sw.js` | nur neue Datei in `APP_FILES` (Test verlangt es). `CACHE_VERSION` macht der release-manager |

Alte Skip-Einträge haben kein `v`, ihr Text ist unbekannt und wird nirgends angezeigt → nicht migrieren.

## Teil 2: Stufenfehler (C-R1a, C-R2a)

Grundsatz aus dem Befund, keine neue Fachregel:
**Aufstieg und „Passt“-Zähler nur auf der aktuellen Stufe (`levelOf`). Absenken immer genau eine
Stufe ab `levelOf`.**

| Stelle | Heute | Neu |
|---|---|---|
| `recordResult` | rechnet mit `attempt.l`; Ergebnis aus „Kleinerer Schritt“ zählt für `pass`, „Zu leicht“ setzt `lvl = attempt.l + 1` (stille Rückstufung) | Stufenregeln nur, wenn `attempt.l === levelOf(a)`; sonst `pass` und `lvl` unverändert, `leveledUp = false` |
| `recordSkip` | senkt auf `attempt.l - 1` (evtl. zwei Stufen) | senkt per `levelDown(a)` eine Stufe ab `levelOf`, Bedingung `levelOf > 1`; setzt damit auch `pass` zurück (wie bei `levelDown` heute schon) |
| `canOfferLevelDown` / `levelDown` | `levelDown(topic, entry.l)` → nach kleinerem Schritt zwei Stufen runter | `levelDown(topic)` immer ab `levelOf`; Angebot nur, wenn `levelOf > 1` und `entry.l <= levelOf` |
| `today.js` Z. 343 | `levelDown(entry.a, entry.l)` | `levelDown(entry.a)` (reine Logik, kein sichtbarer Unterschied im UI) |
| `smallerStep` (C-R2a) | Kaskade bis Stufe 1 | höchstens `max(1, levelOf - 1)`; dort nur andere Varianten derselben Stufe |

Bewusst **nicht** drin (offen, Fachperson/Produkt): Zähler fürs Auslassen und für „Kleinerer
Schritt“, angebotenes statt automatisches Runterstufen (C-R1b), Hinweis nach dreimaligem Nutzen (R2a Teil 2).

## Risiken

1. **Falsche Quelle für die Liste** (Arbeitskopie statt a636484) → alte Einträge bekommen neue Texte. Abwehr: Hash im Kopf, QA vergleicht unabhängig.
2. **Content-Release vor Technik-Release** → Einträge aus der Zwischenzeit falsch. Abwehr: Reihenfolge an release-manager.
3. **Merge-Konflikt mit B-16** (Absage-Antwort, später ebenfalls `recordResult`). Abwehr: dieser Auftrag zuerst.
4. **Szenario-Vergleich wird unlesbar**, weil `topics.js` in der Arbeitskopie parallel geändert wird. Abwehr: Vergleich in sauberen Worktrees mit `js/data/` von HEAD.
5. Einträge vor dem Inhalts-Umbau 2f03936 zeigen schon heute falsche Texte. Nicht zuverlässig reparierbar (Datum der Aktualisierung pro Gerät unbekannt) → Offen an CEO.

## Reihenfolge

1. web-developer: Teil 1 und 2 (Briefing `briefings/web-developer.md`).
2. qa-engineer: unabhängige Prüfung (Briefing `briefings/qa-engineer.md`).
3. tech-lead: Code-Review, Bericht an CEO.
4. Nach CEO-Freigabe: release-manager, **vor oder zusammen mit** dem ersten Content-Release.

privacy-security: nicht nötig. Gespeichert werden nur öffentliche Challenge-Texte, lokal; kein neuer
Datenfluss, keine Fremddienste.
