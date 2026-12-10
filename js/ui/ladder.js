// Ansicht "Leiter": die 6 Stufen pro Thema und die eigenen Challenges.

import { TOPICS } from "../data/topics.js";
import { state, commit, snapshot, restore } from "../core/store.js";
import { MAX_LEVEL, levelOf } from "../core/progress.js";
import { byId, escapeHtml, toast } from "./dom.js";
import { startOwnChallenge, hasRunningChallenge } from "./today.js";

function ladderHtml(topic) {
  const current = levelOf(topic);
  const rungs = TOPICS[topic].levels
    .map((variants, i) => {
      const level = i + 1;
      const status = level < current ? "done" : level === current ? "cur" : "lock";
      return `<div class="rung ${status}"><i>${level < current ? "✓" : level}</i><span>${escapeHtml(variants[0].text)}</span></div>`;
    })
    .join("");
  return `<div class="lad"><h3>${escapeHtml(TOPICS[topic].name)}<small>Stufe ${current}/${MAX_LEVEL}</small></h3>${rungs}</div>`;
}

function ownChallengesHtml() {
  const visible = state.custom.map((own, index) => ({ own, index })).filter(({ own }) => !own.del);
  if (!visible.length) {
    return `<p class="small">Noch keine. Leg auf „Heute“ eine an – für Situationen, die nur in deinem Alltag vorkommen.</p>`;
  }
  return visible
    .map(({ own, index }) => {
      const timesDone = state.log.filter((entry) => entry.cu === own.t && !entry.skip).length;
      const topicName = TOPICS[own.a] ? TOPICS[own.a].name : "";
      return `<div class="it"><span>${escapeHtml(own.t)}<small>${escapeHtml(topicName)}${timesDone ? ` · ${timesDone}× gemacht` : ""}</small></span><button data-use="${index}">Heute</button><button class="x" data-del="${index}" aria-label="Löschen">✕</button></div>`;
    })
    .join("");
}

export function renderLadder() {
  byId("ladders").innerHTML = state.areas.map(ladderHtml).join("");
  byId("owns").innerHTML = `<div class="owns"><h3>Deine eigenen Challenges</h3>${ownChallengesHtml()}</div>`;
}

function useOwn(index) {
  if (hasRunningChallenge()) {
    toast("Schließ zuerst deine laufende Challenge ab.");
    return;
  }
  startOwnChallenge(index);
  document.querySelector('#nav [data-v="heute"]').click();
}

/** Gelöschte bleiben als `del` markiert, damit Verweise (Index) gültig bleiben. */
function deleteOwn(index) {
  const before = snapshot();
  state.custom[index].del = 1;
  const cur = state.cur;
  if (cur && cur.cu === index && cur.ph === "pre") state.cur = null;
  commit();
  toast("Gelöscht.", () => restore(before));
}

export function initLadder() {
  byId("owns").onclick = (event) => {
    const use = event.target.closest("[data-use]");
    const del = event.target.closest("[data-del]");
    if (use) useOwn(Number(use.dataset.use));
    else if (del) deleteOwn(Number(del.dataset.del));
  };
}
