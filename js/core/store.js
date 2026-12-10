// Der gesamte App-Zustand liegt in einem Objekt und wird im localStorage des Geräts gespeichert.
// Es gibt keinen Server und kein Konto.
//
// Die Feldnamen sind bewusst kurz und dürfen NICHT umbenannt werden: Sie stehen so in den
// Daten auf den Handys und in alten Backup-Dateien. Neue Felder immer optional anlegen.

/**
 * @typedef {"pick" | "pre" | "go" | "post" | "done"} Phase
 *   pick = Challenge aussuchen, pre = Nervosität vorher einschätzen, go = jetzt machen,
 *   post = Ergebnis eintragen, done = Vergleich anzeigen.
 *
 * @typedef {Object} Attempt   Die laufende Challenge von heute.
 * @property {string} d        Tag ("JJJJ-MM-TT")
 * @property {number} a        Thema (Index in TOPICS)
 * @property {number} l        Stufe 1–6
 * @property {number} v        Variante innerhalb der Stufe
 * @property {Phase} ph
 * @property {number|null} fear  Nervosität vorher 0–10
 * @property {number[]} f      gewählte Befürchtungen (Index in FEARS)
 * @property {string} [plan]   Wenn-dann-Plan
 * @property {number} [cu]     Index in `custom`, falls eigene Challenge
 *
 * @typedef {Object} LogEntry  Eine abgeschlossene oder abgebrochene Challenge.
 * @property {string} d
 * @property {number} a
 * @property {number} l
 * @property {number} [v]
 * @property {1} [skip]        gesetzt = "Hat heute nicht geklappt"
 * @property {number} [fear]   Nervosität vorher
 * @property {number[]} [f]    Befürchtungen
 * @property {number} [real]   Nervosität wirklich
 * @property {number|null} [came]  Befürchtung eingetreten (Index in FEAR_CAME_TRUE)
 * @property {number} [rat]    Wie lief's (Index in RATINGS)
 * @property {number} [hard]   Wie schwer (Index in DIFFICULTIES)
 * @property {string} [n]      Notiz "Was lief besser als erwartet?"
 * @property {number} [ts]     Zeitstempel
 * @property {string} [plan]
 * @property {string} [cu]     Text der eigenen Challenge
 *
 * @typedef {Object} State
 * @property {boolean} setup   Themenwahl abgeschlossen
 * @property {boolean} seen    Intro gesehen
 * @property {number[]} areas  gewählte Themen (höchstens 3)
 * @property {number} goal     Wochenziel in Tagen
 * @property {Object<number, number>} lvl    aktuelle Stufe pro Thema
 * @property {Object<number, number>} pass   wie oft hintereinander "Passt" pro Thema
 * @property {Object<number, true>} [placed] Einstufung pro Thema erledigt
 * @property {LogEntry[]} log
 * @property {Attempt|null} cur
 * @property {{t: string, a: number, del?: 1}[]} custom   eigene Challenges (gelöschte bleiben markiert,
 *                                                        damit Indizes in `cur.cu` gültig bleiben)
 * @property {{d: string, t: string, ts: number}[]} moments  Mut-Tagebuch ohne Challenge
 * @property {Object<string, {t: string, ts: number, d: string} | {skip: 1}>} [reviews]
 *                                                        Wochenrückblick pro Montag ("JJJJ-MM-TT")
 * @property {string} [lastBackup]
 */

export const STORAGE_KEY = "mutprobe"; // alter App-Name – nicht ändern, sonst sind Daten weg

/** @returns {State} */
function initialState() {
  return { setup: false, seen: false, areas: [], goal: 4, lvl: {}, pass: {}, log: [], cur: null };
}

/** Fehlende Felder aus älteren Versionen ergänzen. */
function withDefaults(saved) {
  const merged = Object.assign(initialState(), saved);
  merged.custom = merged.custom || [];
  merged.moments = merged.moments || [];
  return merged;
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) return withDefaults(saved);
  } catch {
    // Kaputte Daten: mit frischem Zustand starten statt abzustürzen.
  }
  return withDefaults({});
}

/** Live-Bindung: Importierende Module sehen immer den aktuellen Zustand, auch nach `replaceState`. */
export let state = load();

/** Nur speichern, ohne neu zu zeichnen (z. B. während jemand tippt). */
export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Speicher voll oder privat-Modus: App läuft trotzdem weiter.
  }
}

const listeners = [];

/** Wird nach jedem `commit()` aufgerufen – die App zeichnet sich dann neu. */
export function onCommit(listener) {
  listeners.push(listener);
}

/** Speichern und die ganze Oberfläche neu zeichnen. */
export function commit() {
  save();
  refresh();
}

/** Nur neu zeichnen, ohne zu speichern (z. B. Themenwahl öffnen: Schließen der App bricht ab). */
export function refresh() {
  listeners.forEach((listener) => listener());
}

/** Zustand komplett ersetzen (Backup laden, Rückgängig). */
export function replaceState(next) {
  state = withDefaults(next);
  commit();
}

/** Kopie des aktuellen Zustands, um eine Aktion rückgängig machen zu können. */
export function snapshot() {
  return JSON.stringify(state);
}

export function restore(snapshotText) {
  try {
    replaceState(JSON.parse(snapshotText));
  } catch {
    commit();
  }
}
