# Bericht accessibility-specialist an head-of-product – Prüfung Mockup absage-und-hilfe

> Abgelegt vom CEO (der Prüfer hat keine Schreibrechte). Inhalt unverändert, Kontrasttabelle verdichtet.

## Ergebnis

Kontraste überall ok (hell/dunkel), neue Touch-Ziele ≥ 44 px, kein waagrechtes Scrollen bei 320 px. Intro-Folie 5 passt bei 100 % auf 320 × 568 knapp (17 px Luft). **Zwei schwere Mängel:** bei 200 % Schrift werden die Nummern der Hilfe-Karte abgeschnitten (M1), und auf Intro-Folien verschwindet oben Inhalt, der nicht erreichbar ist (M2). Dazu Fokus- und Screenreader-Vorgaben für die Technik. Die drei Selbstmeldungen des Designers sind bestätigt (M6, M7, M2).

**Kontraste (WCAG, Tokens aus css/styles.css, hell / dunkel):** alle Texte zwischen 6,3 und 18,4 :1; Fokusring 12,6–18,4 :1; Intro-Zeile 7,56, Link 12,62 (Link vom Umgebungstext nur 1,67, ok weil unterstrichen). **Einziger Wert unter 3:1:** Rand der Nummernzeile (surface gegen calm-tint) 1,17 / 1,22 → M13.

## Mängelliste

| # | Screen | Element | Problem | Messwert | Vorschlag | Schwere |
|---|---|---|---|---|---|---|
| M1 | 5 (B1) | `.hnum strong`, `.hnum` | Bei 200 % Nummern rechts abgeschnitten, „Telefonseelsorge“ läuft über (`white-space: nowrap` + `* { min-width: 0 }`). | 390/320 px bei 200 %: Name 49 bzw. 101 px Überlauf | `.hnum { flex-wrap: wrap }`, `strong { flex: none }`; bei `b` `overflow-wrap: anywhere; hyphens: auto` | hoch |
| M2 | 6 (B3) | `.sl` in styles.css (`justify-content: center`) | Bei großer Schrift ragt Inhalt oben aus der Folie, auch per Scrollen nicht erreichbar – betrifft **jede** Intro-Folie (bestehender Fehler). | 200 %: 531 px weg bei 320 × 568, 268 px bei 390 × 844 | `.sl { justify-content: safe center; overflow-y: auto }` oder `margin-block: auto` | hoch |
| M3 | 4/5 | Fokus-Vorgabe | Sprungziel nicht festgelegt. | – | siehe Fokus-Vorgabe | hoch |
| M4 | 5 | `.fact.help[tabindex=-1]` | Kein Fokusstil; nach Antippen kein Ring; ohne Rolle/Name sagt der Screenreader nichts Sinnvolles. | Chrome | `:focus { outline: 2px solid var(--ink); outline-offset: 2px }` (bewusst `:focus`), `role="region"` + `aria-labelledby` auf h3 | mittel |
| M5 | 5 | `tel:`-Links | aria-label überschreibt die Unterzeile; „147“ wird als Zahlwort gelesen. | – | Unterzeile per `aria-describedby`, oder Label „… 1 4 7“ (Label-in-Name WCAG 2.5.3 prüfen) | mittel |
| M6 | 4/5 | Anker `#hilfe` | Im Mockup kein `id="hilfe"`. | 0 Treffer | In der App genau ein `id="hilfe"` + `scroll-margin-top` | mittel |
| M7 | 5 | `.help` doppelt belegt | `.fact.help` erbt zentrierten Text und `.hb`-Regeln aus der 60-Sek.-Hilfe. | – | Karte umbenennen (z. B. `.hilfe-karte`), Knopfpaar als gemeinsame Klasse | mittel |
| M8 | 5 | Reihenfolge Karte | Bei 200 % und 4 Nummern steht die erste Nummer ~600 px unter dem Kartenanfang. | Screenshot | Nummern direkt nach h3, Erklärsatz danach (Designfrage) | mittel |
| M9 | 4/5 | Sprung, reduzierte Bewegung | `scrollIntoView({behavior:'smooth'})` ignoriert reduced-motion. | – | smooth nur bei `no-preference` | mittel |
| M10 | 7 (C) | „Passt, danke“ | Entfernt fokussiertes Element, Fokus fällt an Seitenanfang. | – | Fokus danach auf „Noch eine Challenge“ | mittel |
| M11 | 1 | `.abs-hint` | Steht nach den Knöpfen, wird spät vorgelesen. | – | `aria-describedby` von „Hat heute nicht geklappt“ | niedrig |
| M12 | 2 | Absage-Chip | Screenreader liest „Schrägstrich“; „Optional …“ nicht verknüpft. | – | „… ein Nein oder eine Absage …“ (Content), `aria-describedby` | niedrig |
| M13 | 5 | Rand Nummernzeile | Antippbare Fläche kaum erkennbar. | 1,17 / 1,22 | Rand `inset 0 0 0 1px var(--calm)` oder sichtbares „anrufen“ | niedrig |
| M14 | 4/5 | `.hlink` aria-label | Sichtbarer Text nicht zusammenhängend im Namen. | – | ok; alternativ Pfeil in `aria-hidden`-span | niedrig |
| M15 | 7 | `.hint` aria-label „Hinweis“ | Nichtssagend. | – | `aria-labelledby` auf ersten Satz, keine Live-Region | niedrig |
| M16 | 6 | `.ihelp` mit `!important` | Schwer wartbar, 13 px klein. | Link 44 × 111 | eigene Klasse, evtl. 15 px | niedrig |
| M17 | 3 | Toast `role="status"` | Ansage nur, wenn Container vorher im DOM; bei 200 % / 320 px verdeckt er 160 px. | – | Hinweis an Technik | niedrig |

## Fokus-Vorgabe für die Technik (B4, B2, C „Hilfe ansehen“)
1. Tab „Wissen“ aktivieren (`aria-current`), Umschalter auf „Fakten“ (`aria-pressed`).
2. Nach dem Rendern `#hilfe` (role="region", aria-labelledby h3, tabindex="-1") `focus({preventScroll:true})`.
3. Dann `scrollIntoView({block:'start'})`, bei reduzierter Bewegung ohne Animation, mit `scroll-margin-top`.
4. Sichtbarer 2-px-Ring in ink, auch nach Antippen.
5. Screenreader: „Wann du dir Hilfe holen solltest, Region“; nächster Wischer auf Erklärsatz bzw. erste Nummer.
6. `state.cur` bleibt, Fokus muss nicht zurück.

**Teil C:** bewusst still erscheinen lassen (keine Live-Region, keine Fokusverschiebung), im DOM direkt nach „Noch eine Challenge“.
**B1 vs. B2:** B2 etwas besser (Einstieg vor dem Umschalter, auch in „Werkzeuge“).
**Bewegung:** keine neuen Übergänge; offen nur M9.

## Geändert
Nichts (Skripte/Screenshots in /tmp/a11y/).

## Geprüft
Kontraste gerechnet; headless Chrome 320 × 568, 320 × 844, 390 × 844 bei 100 % und 200 % (200 % simuliert durch Verdopplung, keine echte Systemeinstellung; unter iOS skalieren px-Schriften in der WebView nicht mit → mobile-developer). Webfonts im Sandbox-Netz gesperrt, Maße mit Systemschrift. **Nicht geprüft:** echter Screenreader, echte Geräte, native Textskalierung, `tel:` auf Tablet/Desktop, echte App.

## Offen
- Keine 320-px-Screenshots im Ordner.
- M2 ist ein bestehender Fehler aller Intro-Folien → Tech Lead.
- `.seg`-Knöpfe: `min-height: 40px` im CSS (gemessen 44 px nur wegen Zeilenhöhe) – Absicherung fehlt (bestehend).
- M5: Schreibweise der Nummern im aria-label mit Content abstimmen.
