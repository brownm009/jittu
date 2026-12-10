// Wochenkarte oben auf "Heute" (Ring + Tage) und der Wochenrückblick (So–Mi).

import { state, save, commit } from "../core/store.js";
import { completedLogs, activeDaysInWeek, weekStreak, logsOfWeek } from "../core/progress.js";
import { today, dayKey, addDays, mondayOf, weekdayIndex } from "../core/dates.js";
import { byId, escapeHtml, formatDecimal, toast } from "./dom.js";

const RING_LENGTH = 201; // Umfang des Kreises im SVG (2π · 32)
const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const SUNDAY = 6;
const LAST_REVIEW_DAY = 2; // Mittwoch: bis dahin wird noch die Vorwoche angeboten

const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;

export function renderWeek() {
  const monday = mondayOf(new Date());
  const days = activeDaysInWeek(monday);
  const goal = state.goal;
  const streak = weekStreak();
  const total = completedLogs().length;

  byId("ringFg").setAttribute("stroke-dashoffset", RING_LENGTH - RING_LENGTH * Math.min(1, days / goal));
  byId("ringTxt").textContent = `${days}/${goal}`;
  byId("wkTitle").textContent = days >= goal ? "Wochenziel geschafft" : "Diese Woche";
  byId("wkSub").textContent =
    (streak ? plural(streak, "Woche", "Wochen") + " in Folge · " : "") +
    plural(total, "Challenge", "Challenges") +
    " insgesamt";

  const activeDays = new Set(completedLogs().map((entry) => entry.d));
  byId("days").innerHTML = WEEKDAYS.map((label, i) => {
    const day = dayKey(addDays(monday, i));
    return `<span class="${day === today() ? "t" : ""}">${label}<i class="${activeDays.has(day) ? "d" : ""}"></i></span>`;
  }).join("");
}

// ---------- Wochenrückblick ----------

/** Welche Woche gerade zurückgeblickt wird: Sonntag die laufende, Mo–Mi die vorige, sonst keine. */
function reviewedWeek() {
  const now = new Date();
  const weekday = weekdayIndex(now);
  if (weekday === SUNDAY) return mondayOf(now);
  if (weekday <= LAST_REVIEW_DAY) return addDays(mondayOf(now), -7);
  return null;
}

export function renderReview() {
  const box = byId("rev");
  state.reviews = state.reviews || {};
  const monday = reviewedWeek();
  const weekKey = monday && dayKey(monday);
  const entries = monday ? logsOfWeek(monday) : [];
  const existing = weekKey && state.reviews[weekKey];
  const alreadyDone = existing && (existing.t != null || existing.skip);
  if (!entries.length || alreadyDone) {
    box.innerHTML = "";
    return;
  }

  const days = activeDaysInWeek(monday);
  const measured = entries.filter((entry) => entry.fear != null);
  const gap = measured.length
    ? measured.reduce((sum, entry) => sum + (entry.fear - entry.real), 0) / measured.length
    : 0;
  const best = entries.filter((entry) => entry.n).sort((a, b) => (b.rat || 0) - (a.rat || 0))[0];
  const isSunday = weekdayIndex(new Date()) === SUNDAY;

  let insight = "";
  if (measured.length && gap > 0.4)
    insight = `<li>Dein Kopf hat im Schnitt um ${formatDecimal(gap)} Punkte übertrieben</li>`;
  else if (measured.length) insight = `<li>Deine Einschätzung lag ziemlich genau</li>`;

  box.innerHTML = `<div class="rev">
  <div class="hs">Wochenrückblick${isSunday ? "" : " · letzte Woche"}</div>
  <h3>${days >= state.goal ? "Wochenziel geschafft." : `${days} von ${state.goal} Tagen – jeder zählt.`}</h3>
  <ul><li>${plural(entries.length, "Challenge", "Challenges")} gemacht</li>${insight}${best ? `<li>Bester Moment: „${escapeHtml(best.n)}“</li>` : ""}</ul>
  <label for="revIn" class="small" style="display:block;margin:0 0 6px">Was nimmst du mit in die nächste Woche?</label>
  <textarea id="revIn" maxlength="240" placeholder="z. B. Öfter einfach anfangen, nicht so lang überlegen."></textarea>
  <div class="row"><button id="revSkip">Später</button><button class="pri2" id="revOk">Speichern</button></div>
</div>`;

  byId("revSkip").onclick = () => {
    state.reviews[weekKey] = { skip: 1 };
    save();
    renderReview();
  };
  byId("revOk").onclick = () => {
    const text = byId("revIn").value.trim();
    if (text.length < 3) {
      toast("Schreib kurz einen Satz – oder tipp auf „Später“.");
      return;
    }
    state.reviews[weekKey] = { t: text, ts: Date.now(), d: today() };
    commit();
    toast("Gespeichert – steht jetzt im Mut-Tagebuch.");
  };
}
