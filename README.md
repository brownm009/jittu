# Jittu

Social Skills üben – eine kleine Mutprobe am Tag. Installierbar als App.

**App öffnen:** https://brownm009.github.io/jittu/

- iPhone: in Safari öffnen → Teilen → „Zum Home-Bildschirm“
- Android: in Chrome öffnen → ⋮ → „App installieren“

Alle Einträge bleiben lokal auf dem Gerät. Kein Account, kein Tracking.

---

## Für Entwickler

Reines HTML/CSS/JavaScript mit ES-Modulen. Kein Build-Schritt, keine Abhängigkeiten im Browser –
GitHub Pages liefert die Dateien direkt aus.

### Aufbau

```
index.html            nur Markup (Bildschirme, Tab-Bar)
css/styles.css        alle Styles, Farben als CSS-Variablen (hell/dunkel)
sw.js                 Service Worker: Offline-Cache, Update-Strategie
js/
  main.js             Start, Bildschirm-Steuerung, Tab-Wechsel
  core/               Logik ohne Oberfläche
    store.js          Zustand laden/speichern, Datenformat (JSDoc), Rückgängig
    progress.js       Stufenregeln, Auswahl, Einstufung, Woche, Statistik
    dates.js          Datumshilfen ("JJJJ-MM-TT")
  data/               Inhalte
    topics.js         11 Themen × 6 Stufen × 4 Challenges + je 3 Werkzeuge
    facts.js          Wissenskarten mit Quelle
    texts.js          feste Auswahl-Texte (Befürchtungen, Bewertungen …)
  ui/                 eine Datei pro Ansicht
    today.js          Challenge-Karte: aussuchen → vorher → machen → nachher → Ergebnis
    week.js           Wochenring und Wochenrückblick
    ladder.js         Leiter und eigene Challenges
    insights.js       Erkenntnisse, Grafik, Mut-Tagebuch, Teilen
    knowledge.js      Werkzeuge und Fakten
    setup.js          Themenwahl und Einstufung
    intro.js, help.js, backup.js, dom.js
tests/                Playwright-Tests (siehe unten)
```

**Datenfluss:** Ansichten ändern `state` und rufen `commit()` auf → speichern → alles wird neu
gezeichnet. Für kleine Änderungen ohne Neuzeichnen (z. B. während jemand tippt) gibt es `save()`.

### Wichtige Regeln

- Der Speicher-Schlüssel heißt `mutprobe` und die Feldnamen im Zustand sind kurz (`a`, `l`, `v` …).
  **Nicht umbenennen** – sonst verlieren Nutzer ihre Daten und alte Backups laden nicht mehr.
- Reihenfolge von Themen, Stufen und Varianten in `topics.js` nicht umstellen – gespeicherte
  Challenges verweisen per Index darauf. Texte ändern ist okay.
- Nutzertext immer über `escapeHtml()` ins HTML.
- Neue JS/CSS-Datei → in `APP_FILES` in `sw.js` eintragen (der Test prüft das).

### Inhalte ändern

Challenges, Werkzeuge und Fakten direkt in `js/data/` bearbeiten. Regeln für gute Challenges:
echte Begegnung mit einer anderen Person, heute machbar, konkret, ein Satz in Du-Form.

### Testen

```bash
pip install playwright && playwright install chromium
python3 tests/smoke_test.py
```

Für größere Umbauten gibt es einen Vorher/Nachher-Vergleich: `tests/scenario.py` klickt alle
Funktionen durch und speichert eine Spur (Texte + Zustand). Spur vom alten Stand erzeugen,
ändern, neue Spur erzeugen, dann `tests/compare_traces.py alt.json neu.json`.

```bash
python3 -m http.server 8731 &
python3 tests/scenario.py 8731 /tmp/spur.json
```

### Veröffentlichen

1. `CACHE_VERSION` in `sw.js` hochzählen.
2. Tests laufen lassen, pushen – GitHub Pages aktualisiert in ~1 Minute.
3. Am Handy die App einmal ganz schließen und neu öffnen.
