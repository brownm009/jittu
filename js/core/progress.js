// Fachlogik ohne Oberfläche: welche Challenge dran ist, wann eine Stufe steigt,
// Wochenziel und Statistiken. Alles hier liest/ändert nur `state`, nie das DOM.

import { TOPICS } from "../data/topics.js";
import { FACTS } from "../data/facts.js";
import { DIFFICULTY, CAME_TRUE, OWN_CHALLENGE_TIP } from "../data/texts.js";
import { state } from "./store.js";
import { today, dayKey, addDays, mondayOf } from "./dates.js";

export const MAX_LEVEL = 6;
export const MAX_TOPICS = 3;
/** So oft hintereinander "Passt", dann geht's eine Stufe höher. */
const FITS_NEEDED_FOR_LEVEL_UP = 2;
/** Ab dieser Nervosität führt "Nicht geklappt" zu einer leichteren Stufe. */
const FEAR_THRESHOLD_FOR_LEVEL_DOWN = 8;

// ---------- Challenges ----------

export function levelOf(topic) {
  return state.lvl[topic] || 1;
}

export function variantsOf(topic, level) {
  return TOPICS[topic].levels[level - 1];
}

/** Die Challenge (Text + Tipp) zu Thema, Stufe und Variante. */
export function challengeAt(topic, level, variant = 0) {
  const variants = variantsOf(topic, level);
  return variants[variant % variants.length];
}

/** Text + Tipp der laufenden Challenge – auch für eigene Challenges. */
export function challengeOf(attempt) {
  const own = attempt.cu != null && state.custom[attempt.cu];
  return own ? { text: own.t, tip: OWN_CHALLENGE_TIP } : challengeAt(attempt.a, attempt.l, attempt.v);
}

/** Text einer Challenge im Verlauf. */
export function logText(entry) {
  return entry.cu || challengeAt(entry.a, entry.l, entry.v).text;
}

// ---------- Verlauf ----------

/** Alle wirklich gemachten Challenges (ohne "Hat nicht geklappt"). */
export function completedLogs() {
  return state.log.filter((entry) => !entry.skip);
}

/** Letzter Tag, an dem das Thema geübt wurde ("" = nie). */
function lastPracticed(topic) {
  const days = state.log
    .filter((entry) => entry.a === topic)
    .map((entry) => entry.d)
    .sort();
  return days.length ? days[days.length - 1] : "";
}

/** Gewählte Themen, am längsten nicht geübtes zuerst. */
function topicsByLeastRecent() {
  return state.areas
    .slice()
    .sort(
      (x, y) =>
        lastPracticed(x).localeCompare(lastPracticed(y)) || state.areas.indexOf(x) - state.areas.indexOf(y),
    );
}

// ---------- Laufende Challenge ----------

/**
 * Neue Challenge auf der aktuellen Stufe des Themas.
 * Ohne Variante wird reihum die nächste genommen, damit man nicht immer dieselbe sieht.
 */
export function newAttempt(topic, variant) {
  const level = levelOf(topic);
  if (variant == null) {
    const doneOnLevel = state.log.filter(
      (entry) => entry.a === topic && entry.l === level && !entry.skip,
    ).length;
    variant = doneOnLevel % variantsOf(topic, level).length;
  }
  return { d: today(), a: topic, l: level, v: variant, ph: "pre", fear: null, f: [] };
}

/** Startpunkt eines Tages: Auswahl-Bildschirm. */
export function newPickAttempt() {
  return { ...newAttempt(topicsByLeastRecent()[0]), ph: "pick" };
}

/** Sorgt dafür, dass es für heute eine passende laufende Challenge gibt. */
export function ensureCurrentAttempt() {
  const current = state.cur;
  const isRunning = current && (current.ph === "go" || current.ph === "post");
  const isFromToday = current && current.d === today();
  if (isRunning) return false;
  if (isFromToday && (current.ph === "done" || state.areas.includes(current.a))) return false;
  state.cur = newPickAttempt();
  return true;
}

/**
 * Vorschläge für den Auswahl-Bildschirm: insgesamt 4–6, abwechselnd aus den Themen,
 * jeweils auf der aktuellen Stufe.
 */
export function pickOptions() {
  const topics = topicsByLeastRecent();
  const perTopic = topics.length === 1 ? 4 : topics.length === 2 ? 3 : 2;
  const options = [];
  for (let k = 0; k < perTopic; k++) {
    for (const topic of topics) {
      const base = newAttempt(topic);
      const count = variantsOf(topic, base.l).length;
      if (k < count) options.push({ a: topic, l: base.l, v: (base.v + k) % count });
    }
  }
  return options;
}

/**
 * "Kleinerer Schritt": eine Stufe tiefer, auf Stufe 1 eine andere Variante.
 * @returns {{ attempt: object, message: string }}
 */
export function smallerStep(attempt) {
  if (attempt.cu != null) {
    return {
      attempt: newAttempt(attempt.a),
      message: "Mach deine eigene Challenge kleiner – oder nimm eine von der Leiter.",
    };
  }
  const next = newAttempt(attempt.a);
  next.plan = attempt.plan;
  if (attempt.l > 1) {
    next.l = attempt.l - 1;
    next.v = 0;
    return { attempt: next, message: "Eine Stufe kleiner. Schätz kurz neu ein." };
  }
  next.v = ((attempt.v || 0) + 1) % variantsOf(attempt.a, 1).length;
  return { attempt: next, message: "Das ist schon die kleinste Stufe – hier eine andere Variante." };
}

/**
 * Ergebnis eintragen und Stufenregeln anwenden:
 * "Zu leicht" → hoch, zweimal "Passt" → hoch, "Zu schwer" → Zähler zurück.
 * Eigene Challenges ändern keine Stufe.
 * @returns {{ entry: LogEntry, leveledUp: boolean }}
 */
export function recordResult(attempt, { real, came, rat, hard, note }) {
  const entry = {
    d: today(),
    a: attempt.a,
    l: attempt.l,
    v: attempt.v || 0,
    fear: attempt.fear,
    f: attempt.f,
    real,
    came: attempt.f.length ? (came ?? null) : null,
    rat,
    hard,
    n: note,
    ts: Date.now(),
  };
  if (attempt.plan) entry.plan = attempt.plan;
  const own = attempt.cu != null && state.custom[attempt.cu];
  if (own) entry.cu = own.t;
  state.log.push(entry);

  let shouldLevelUp = false;
  if (!entry.cu) {
    if (hard === DIFFICULTY.TOO_EASY) {
      shouldLevelUp = true;
    } else if (hard === DIFFICULTY.FITS) {
      state.pass[attempt.a] = (state.pass[attempt.a] || 0) + 1;
      shouldLevelUp = state.pass[attempt.a] >= FITS_NEEDED_FOR_LEVEL_UP;
    } else {
      state.pass[attempt.a] = 0;
    }
  }
  const leveledUp = shouldLevelUp && attempt.l < MAX_LEVEL;
  if (leveledUp) {
    state.lvl[attempt.a] = attempt.l + 1;
    state.pass[attempt.a] = 0;
  }
  attempt.ph = "done";
  return { entry, leveledUp };
}

/**
 * "Hat heute nicht geklappt" eintragen. Bei großer Angst geht's eine Stufe runter.
 * @returns {boolean} ob die Stufe gesenkt wurde
 */
export function recordSkip(attempt) {
  state.log.push({ d: today(), a: attempt.a, l: attempt.l, skip: 1 });
  state.cur = null;
  const tooScary = attempt.fear >= FEAR_THRESHOLD_FOR_LEVEL_DOWN;
  if (attempt.cu == null && attempt.l > 1 && tooScary) {
    state.lvl[attempt.a] = attempt.l - 1;
    return true;
  }
  return false;
}

/** Nach "Zu schwer" anbieten, beim nächsten Mal eine Stufe tiefer zu starten? */
export function canOfferLevelDown(entry) {
  return entry.hard === DIFFICULTY.TOO_HARD && !entry.cu && entry.l > 1 && levelOf(entry.a) >= entry.l;
}

export function levelDown(topic, fromLevel) {
  state.lvl[topic] = Math.max(1, fromLevel - 1);
  state.pass[topic] = 0;
}

// ---------- Einstufung ----------

/** Diese Stufen werden beim Start abgefragt (jeweils Variante 0). */
export const PLACEMENT_LEVELS = [2, 4, 6];
const ANSWER = { EASY: 0, SO_SO: 1 };

/**
 * Startstufe = knapp über dem, was sich noch leicht anfühlt.
 * Beispiel: Stufe 2 easy, Stufe 4 "geht so" → Start bei 4.
 */
export function placementLevel(answers) {
  let level = 1;
  for (let i = 0; i < PLACEMENT_LEVELS.length; i++) {
    if (answers[i] === ANSWER.EASY) {
      level = Math.min(MAX_LEVEL, PLACEMENT_LEVELS[i] + 1);
      continue;
    }
    if (answers[i] === ANSWER.SO_SO) level = Math.max(level, PLACEMENT_LEVELS[i]);
    break;
  }
  return level;
}

// ---------- Woche ----------

function logsBetween(monday) {
  const start = dayKey(monday);
  const end = dayKey(addDays(monday, 6));
  return completedLogs().filter((entry) => entry.d >= start && entry.d <= end);
}

/** Gemachte Challenges in der Woche ab `monday`. */
export function logsOfWeek(monday) {
  return logsBetween(monday);
}

/** An wie vielen verschiedenen Tagen in der Woche etwas gemacht wurde. */
export function activeDaysInWeek(monday) {
  return new Set(logsBetween(monday).map((entry) => entry.d)).size;
}

/** Wochen in Folge mit erreichtem Wochenziel (die laufende Woche zählt, sobald sie geschafft ist). */
export function weekStreak() {
  let streak = 0;
  let monday = mondayOf(new Date());
  if (activeDaysInWeek(monday) >= state.goal) streak++;
  monday = addDays(monday, -7);
  while (activeDaysInWeek(monday) >= state.goal) {
    streak++;
    monday = addDays(monday, -7);
  }
  return streak;
}

// ---------- Wissen ----------

/** Freigeschaltete Wissenskarten: 2 zu Beginn, dann eine pro 2 Challenges. */
export function unlockedFactCount(completedCount = completedLogs().length) {
  return Math.min(FACTS.length, 2 + Math.floor(completedCount / 2));
}

// ---------- Statistik ----------

/** Challenges mit Vorher/Nachher-Werten. */
export function measuredLogs() {
  return completedLogs().filter((entry) => entry.fear != null);
}

export function average(entries, field) {
  return entries.reduce((sum, entry) => sum + entry[field], 0) / entries.length;
}

/** Wie oft die Befürchtung voll / teilweise eingetreten ist. */
export function fearStats(entries) {
  const answered = entries.filter((entry) => entry.came != null);
  return {
    answered: answered.length,
    cameTrue: answered.filter((entry) => entry.came === CAME_TRUE.YES).length,
    partly: answered.filter((entry) => entry.came === CAME_TRUE.PARTLY).length,
  };
}
