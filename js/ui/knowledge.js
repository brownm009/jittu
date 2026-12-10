// Ansicht "Wissen": Werkzeuge (Techniken) und Fakten (Wissenskarten).

import { TOPICS } from "../data/topics.js";
import { FACTS } from "../data/facts.js";
import { state } from "../core/store.js";
import { completedLogs, unlockedFactCount } from "../core/progress.js";
import { byId, escapeHtml } from "./dom.js";
import { showIntro } from "./intro.js";

/** Ein Werkzeug als Karte – wird auch auf der Challenge-Karte verwendet. */
export function toolHtml(tool) {
  return `<div class="tl"><h4>${escapeHtml(tool.title)}</h4><p class="when">${escapeHtml(tool.when)}</p><ol>${tool.steps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("")}</ol><p class="ex">${escapeHtml(tool.example)}</p></div>`;
}

const HELP_CARD = `<div class="fact help"><h3>Wann du dir Hilfe holen solltest</h3><p>Wenn du Schule, Treffen oder Reden über Wochen vermeidest, dich in sozialen Situationen fast immer schämst oder Angst hast, oder es dich richtig runterzieht: Das ist kein Charakterfehler, sondern gut behandelbar. Rede mit einer Vertrauensperson, deiner Hausärztin oder ruf anonym und kostenlos bei Rat auf Draht an: 147.</p><small>Diese App ersetzt keine Therapie.</small></div>`;

export function renderFacts() {
  const done = completedLogs().length;
  const unlocked = unlockedFactCount(done);
  const challengesUntilNext = Math.max(1, 2 * (unlocked - 1) - done);
  const cards = FACTS.slice(0, unlocked).map(
    (fact) =>
      `<div class="fact"><h3>${escapeHtml(fact.title)}</h3><p>${escapeHtml(fact.text)}</p><small>Quelle: ${escapeHtml(fact.source)}</small></div>`,
  );
  if (unlocked < FACTS.length) {
    cards.push(
      `<div class="fact lock"><h3>Nächste Karte</h3><p>Noch ${challengesUntilNext} Challenge(s), dann schaltet sie sich frei.</p></div>`,
    );
  }
  byId("facts").innerHTML = cards.join("") + HELP_CARD;
}

/** Werkzeuge der eigenen Themen offen, alle anderen eingeklappt darunter. */
export function renderTools() {
  const mine = state.areas;
  const others = TOPICS.map((_, i) => i).filter((i) => !mine.includes(i));
  const mineHtml = mine
    .map(
      (topic) =>
        `<div class="tgroup"><h3>${escapeHtml(TOPICS[topic].name)}</h3>${TOPICS[topic].tools.map(toolHtml).join("")}</div>`,
    )
    .join("");
  const othersHtml = others.length
    ? `<h3 class="more-h">Weitere Themen</h3>` +
      others
        .map(
          (topic) =>
            `<details class="tmore"><summary>${escapeHtml(TOPICS[topic].name)}<span>${TOPICS[topic].tools.length} Werkzeuge</span></summary>${TOPICS[topic].tools.map(toolHtml).join("")}</details>`,
        )
        .join("")
    : "";
  byId("tools").innerHTML = mineHtml + othersHtml;
}

export function initKnowledge() {
  byId("replay").onclick = showIntro;
  // Umschalter Werkzeuge / Fakten
  byId("wSeg").onclick = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    [...byId("wSeg").children].forEach((b) => b.setAttribute("aria-pressed", b === button));
    byId("wTools").hidden = button.dataset.s !== "tools";
    byId("wFacts").hidden = button.dataset.s !== "facts";
  };
}
