// Ansicht "Erkenntnisse": Kennzahlen, Grafik "Kopf gegen Realität", letzte Vergleiche,
// Mut-Tagebuch und "Fortschritt teilen".

import { TOPICS } from "../data/topics.js";
import { RATING_GREAT, DIFFICULTY } from "../data/texts.js";
import { state, save } from "../core/store.js";
import {
  completedLogs,
  measuredLogs,
  average,
  fearStats,
  logText,
  levelOf,
  weekStreak,
} from "../core/progress.js";
import { today, formatShortDate } from "../core/dates.js";
import { byId, escapeHtml, formatDecimal, toast } from "./dom.js";

/** Ab so viel Unterschied (Punkte) gilt eine Einschätzung als "übertrieben". */
const NOTABLE_GAP = 0.4;
const CHART_POINTS = 14;
const RECENT_COMPARISONS = 10;
const DIARY_LIMIT = 30;

// ---------- Grafik ----------

/** Liniengrafik: erwartete (gestrichelt) und echte Nervosität der letzten Challenges. */
function chartHtml(entries) {
  const points = entries.slice(-CHART_POINTS);
  if (points.length < 2) return "";

  const width = 320;
  const height = 150;
  const pad = { left: 26, right: 8, top: 8, bottom: 22 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const x = (i) => pad.left + (i * innerW) / (points.length - 1);
  const y = (value) => pad.top + innerH - (value / 10) * innerH;
  const point = (i, value) => `${x(i).toFixed(1)} ${y(value).toFixed(1)}`;

  const line = (field) => points.map((p, i) => (i ? "L" : "M") + point(i, p[field])).join(" ");
  // Fläche zwischen beiden Linien: oben entlang "erwartet", zurück entlang "wirklich".
  const gapArea =
    line("fear") +
    " " +
    points
      .slice()
      .reverse()
      .map((p, j) => "L" + point(points.length - 1 - j, p.real))
      .join(" ") +
    "Z";
  const grid = [0, 5, 10]
    .map(
      (v) =>
        `<line x1="${pad.left}" x2="${width - pad.right}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pad.left - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`,
    )
    .join("");
  const dots = (field, color) =>
    points
      .map(
        (p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p[field]).toFixed(1)}" r="3.5" fill="${color}"/>`,
      )
      .join("");
  const gap = points.reduce((sum, p) => sum + (p.fear - p.real), 0) / points.length;
  const caption =
    gap > NOTABLE_GAP
      ? "Die Fläche dazwischen ist das, was dein Kopf übertreibt."
      : "Je näher die Linien, desto besser schätzt du dich ein.";

  return `<div class="chart"><h3>Kopf gegen Realität</h3><p class="small" style="margin:0">Deine letzten ${points.length} Challenges. ${caption}</p>
<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Nervosität erwartet und wirklich, letzte ${points.length} Challenges">${grid}
  <path d="${gapArea}" fill="var(--calm)" opacity=".12"/>
  <path d="${line("fear")}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="${line("real")}" fill="none" stroke="var(--calm)" stroke-width="2.5"/>
  ${dots("fear", "var(--muted)")}${dots("real", "var(--calm)")}
  <text x="${pad.left}" y="${height - 4}" font-size="11" fill="var(--muted)">älter</text><text x="${width - pad.right}" y="${height - 4}" text-anchor="end" font-size="11" fill="var(--muted)">neuer</text>
</svg>
<div class="leg"><span><i style="background:var(--muted)"></i>Erwartet</span><span><i style="background:var(--calm)"></i>Wirklich</span></div></div>`;
}

// ---------- Vergleich einzelner Challenges ----------

function comparisonsHtml(entries) {
  const bar = (label, value, color) =>
    `<div class="b"><span>${label}</span><div><i style="width:${value * 10}%;background:${color}"></i></div><span>${value}</span></div>`;
  const rows = entries
    .slice(-RECENT_COMPARISONS)
    .reverse()
    .map(
      (entry) =>
        `<div class="cr"><div class="t">${escapeHtml(logText(entry))}</div>${bar("Erwartet", entry.fear, "var(--muted)")}${bar("Wirklich", entry.real, "var(--calm)")}${entry.n ? `<div style="font-size:14px;color:var(--muted)">„${escapeHtml(entry.n)}“</div>` : ""}</div>`,
    )
    .join("");
  return `<div class="cmp"><div class="leg"><span><i style="background:var(--muted)"></i>Erwartet</span><span><i style="background:var(--calm)"></i>Wirklich</span></div>
${rows}</div>`;
}

// ---------- Mut-Tagebuch ----------

/** Notizen aus Challenges, freie Einträge und Wochenrückblicke – neueste zuerst. */
function diaryEntries() {
  const fromChallenges = completedLogs()
    .filter((entry) => entry.n)
    .map((entry, i) => ({ d: entry.d, text: entry.n, source: logText(entry), order: entry.ts || i }));
  const fromMoments = state.moments.map((moment, i) => ({
    d: moment.d,
    text: moment.t,
    source: "Ohne Challenge",
    order: moment.ts || i,
  }));
  const fromReviews = Object.values(state.reviews || {})
    .filter((review) => review.t)
    .map((review, i) => ({ d: review.d, text: review.t, source: "Wochenrückblick", order: review.ts || i }));
  return [...fromChallenges, ...fromMoments, ...fromReviews].sort(
    (a, b) => b.d.localeCompare(a.d) || b.order - a.order,
  );
}

function diaryHtml() {
  const entries = diaryEntries();
  const list = entries.length
    ? entries
        .slice(0, DIARY_LIMIT)
        .map(
          (entry) =>
            `<div class="it"><p>„${escapeHtml(entry.text)}“</p><small>${formatShortDate(entry.d)} · ${escapeHtml(entry.source)}</small></div>`,
        )
        .join("")
    : `<p class="small">Noch leer. Beim Eintragen einer Challenge kannst du einen Satz dazuschreiben – der landet hier.</p>`;
  return `<div class="diary"><h3>Dein Mut-Tagebuch</h3><p class="small" style="margin:0">Lies das, bevor du dich das nächste Mal nicht traust.</p>
<div class="mom"><input id="momIn" maxlength="200" placeholder="Was hast du dich getraut?" aria-label="Mutigen Moment eintragen"><button id="momOk">Dazu</button></div>
${list}</div>`;
}

function bindDiary() {
  const input = byId("momIn");
  const add = () => {
    const text = input.value.trim();
    if (text.length < 3) {
      toast("Schreib kurz, was du gemacht hast.");
      return;
    }
    state.moments.push({ d: today(), t: text, ts: Date.now() });
    save();
    renderInsights();
    toast("Eingetragen. Stark.");
  };
  byId("momOk").onclick = add;
  input.onkeydown = (event) => {
    if (event.key === "Enter") add();
  };
}

// ---------- Teilen ----------

/** Kurze Zusammenfassung ohne Notizen, z. B. für die Testrunde in WhatsApp. */
function shareText() {
  const measured = measuredLogs();
  const skipped = state.log.filter((entry) => entry.skip).length;
  const activeDays = new Set(completedLogs().map((entry) => entry.d)).size;
  const firstDay = state.log.length ? state.log.map((entry) => entry.d).sort()[0] : today();
  const avg = (field) => (measured.length ? average(measured, field).toFixed(1) : "–");
  const fears = fearStats(measured);
  const great = measured.filter((entry) => entry.rat === RATING_GREAT).length;
  const tooHard = measured.filter((entry) => entry.hard === DIFFICULTY.TOO_HARD).length;
  const topics = state.areas.map((topic) => `${TOPICS[topic].name} (Stufe ${levelOf(topic)})`).join(", ");
  return [
    "Jittu – mein Fortschritt",
    `Seit: ${firstDay} · aktive Tage: ${activeDays}`,
    `Challenges geschafft: ${measured.length} · nicht geklappt: ${skipped}`,
    `Nervosität erwartet Ø ${avg("fear")} / wirklich Ø ${avg("real")}`,
    "Befürchtung voll eingetreten: " + (fears.answered ? `${fears.cameTrue} von ${fears.answered}` : "–"),
    `„Richtig gut“: ${great} · „Zu schwer“: ${tooHard}`,
    `Themen: ${topics}`,
    `Wochenziel: ${state.goal} Tage · Wochen in Folge: ${weekStreak()}`,
  ].join("\n");
}

async function share() {
  const text = shareText();
  const message = byId("shareMsg");
  try {
    await navigator.clipboard.writeText(text);
    message.textContent = "Kopiert. Jetzt einfach in WhatsApp einfügen.";
  } catch {
    // Ohne Zwischenablage-Rechte: Text zum selbst Kopieren anzeigen.
    const fallback = byId("shareTxt");
    fallback.hidden = false;
    fallback.value = text;
    fallback.focus();
    fallback.select();
    message.textContent = "Kopieren ging nicht automatisch – markier den Text und kopier ihn selbst.";
  }
}

// ---------- Ansicht ----------

function headline(gap) {
  if (gap > NOTABLE_GAP) return `Im Schnitt war's ${formatDecimal(gap)} Punkte weniger schlimm als erwartet.`;
  if (gap < -NOTABLE_GAP) return "Bisher war's oft härter als gedacht – und du ziehst trotzdem durch.";
  return "Deine Erwartungen treffen ziemlich genau.";
}

export function renderInsights() {
  const box = byId("erk");
  const entries = measuredLogs();
  if (!entries.length) {
    box.innerHTML = `<h2 class="vt">Erkenntnisse</h2><div class="empty" style="margin-top:14px">Sobald du deine erste Challenge eingetragen hast, siehst du hier, wie sehr deine Erwartung und die Realität auseinanderliegen.</div>${diaryHtml()}`;
    bindDiary();
    return;
  }

  const avgFear = average(entries, "fear");
  const gap = avgFear - average(entries, "real");
  const fears = fearStats(entries);
  const great = entries.filter((entry) => entry.rat === RATING_GREAT).length;
  const cameTruePercent = fears.answered ? Math.round((fears.cameTrue / fears.answered) * 100) + " %" : "–";

  box.innerHTML = `<h2 class="hl">${headline(gap)}</h2>
<div class="kpi">
  <div><b>${entries.length}</b><span>Challenges gemacht</span></div>
  <div><b>${cameTruePercent}</b><span>Befürchtungen voll eingetreten${fears.answered ? ` (${fears.partly}× teilweise)` : ""}</span></div>
  <div><b>${formatDecimal(avgFear)}</b><span>Ø Nervosität erwartet</span></div>
  <div><b>${great}</b><span>davon „richtig gut“</span></div>
</div>
${chartHtml(entries)}${comparisonsHtml(entries)}
${diaryHtml()}
<div class="share"><button class="pri" id="shareBtn">Fortschritt teilen</button><p class="off" id="shareMsg">Kopiert eine kurze Zusammenfassung ohne deine Notizen, zum Beispiel für die Testrunde.</p><textarea id="shareTxt" readonly hidden></textarea></div>`;
  bindDiary();
  byId("shareBtn").onclick = share;
}
