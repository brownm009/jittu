// Themenwahl (1–3 Themen + Wochenziel) und Einstufung pro neuem Thema.

import { TOPICS } from "../data/topics.js";
import { PLACEMENT_ANSWERS } from "../data/texts.js";
import { state, commit, refresh } from "../core/store.js";
import { MAX_TOPICS, PLACEMENT_LEVELS, placementLevel, challengeAt } from "../core/progress.js";
import { byId, escapeHtml, toast, selectChip } from "./dom.js";

// Auswahl während der Themenwahl – wird erst bei "Los geht's" übernommen.
let chosenTopics = [];
let chosenGoal = 4;

// Einstufung: welche Themen noch dran sind und die Antworten zum aktuellen Thema.
let placementQueue = [];
let placementIndex = 0;
let answers = [];

// ---------- Themenwahl ----------

export function renderSetup() {
  chosenTopics = state.areas.slice();
  chosenGoal = state.goal;
  byId("areas").innerHTML = TOPICS.map(
    (topic, i) =>
      `<button class="ar" data-a="${i}" aria-pressed="${chosenTopics.includes(i)}"><b>${escapeHtml(topic.name)}</b><small>${escapeHtml(topic.description)}</small></button>`,
  ).join("");
  [...byId("goal").children].forEach((button) =>
    button.setAttribute("aria-pressed", Number(button.dataset.g) === chosenGoal),
  );
  byId("setOk").disabled = !chosenTopics.length;
}

function toggleTopic(button) {
  const topic = Number(button.dataset.a);
  if (chosenTopics.includes(topic)) {
    chosenTopics = chosenTopics.filter((t) => t !== topic);
  } else if (chosenTopics.length >= MAX_TOPICS) {
    toast("Max. 3 Themen – lieber fokussiert");
    return;
  } else {
    chosenTopics.push(topic);
  }
  button.setAttribute("aria-pressed", chosenTopics.includes(topic));
  byId("setOk").disabled = !chosenTopics.length;
}

function confirmSetup() {
  state.areas = chosenTopics;
  state.goal = chosenGoal;
  chosenTopics.forEach((topic) => {
    if (!state.lvl[topic]) state.lvl[topic] = 1;
  });
  // Eine noch nicht begonnene Challenge aus einem abgewählten Thema verwerfen.
  const cur = state.cur;
  if (cur && (cur.ph === "pre" || cur.ph === "pick") && !state.areas.includes(cur.a)) state.cur = null;
  state.placed = state.placed || {};

  const needsPlacement = chosenTopics.filter(
    (topic) => !state.placed[topic] && !state.log.some((entry) => entry.a === topic),
  );
  if (needsPlacement.length) startPlacement(needsPlacement);
  else finishSetup();
}

function finishSetup() {
  state.setup = true;
  byId("place").hidden = true;
  commit();
}

// ---------- Einstufung ----------

function startPlacement(topics) {
  placementQueue = topics;
  placementIndex = 0;
  byId("setup").hidden = true;
  renderPlacement();
}

function renderPlacement() {
  const topic = placementQueue[placementIndex];
  answers = PLACEMENT_LEVELS.map(() => null);
  byId("place").hidden = false;
  scrollTo(0, 0);
  byId("pStep").textContent = `Einstufung · Thema ${placementIndex + 1} von ${placementQueue.length}`;
  byId("pTitle").textContent = TOPICS[topic].name;
  byId("pQs").innerHTML = PLACEMENT_LEVELS.map(
    (level, i) =>
      `<div class="pq"><b>${escapeHtml(challengeAt(topic, level, 0).text)}</b><div class="chips" data-q="${i}" role="group" aria-label="Wie leicht">${PLACEMENT_ANSWERS.map(
        (label, j) => `<button class="chip" data-v="${j}" aria-pressed="false">${label}</button>`,
      ).join("")}</div></div>`,
  ).join("");
  byId("pOk").disabled = true;
  byId("pNeed").hidden = false;
  byId("pOk").textContent = placementIndex === placementQueue.length - 1 ? "Fertig" : "Weiter";
}

function answerQuestion(chip) {
  const group = chip.parentElement;
  answers[Number(group.dataset.q)] = Number(chip.dataset.v);
  selectChip(group, chip);
  const complete = answers.every((answer) => answer != null);
  byId("pOk").disabled = !complete;
  byId("pNeed").hidden = complete;
}

function placeCurrentTopic(level) {
  const topic = placementQueue[placementIndex];
  state.lvl[topic] = level;
  state.placed[topic] = true;
  // Vorschläge/Challenge mit alter Stufe neu erzeugen lassen.
  const cur = state.cur;
  if (cur && (cur.ph === "pick" || (cur.a === topic && cur.ph === "pre"))) state.cur = null;

  placementIndex++;
  if (placementIndex < placementQueue.length) {
    renderPlacement();
    return;
  }
  const summary = placementQueue.map((t) => `${TOPICS[t].name}: Stufe ${state.lvl[t]}`).join(" · ");
  finishSetup();
  toast("Startstufen: " + summary);
}

export function initSetup() {
  byId("areas").onclick = (event) => {
    const button = event.target.closest(".ar");
    if (button) toggleTopic(button);
  };
  byId("goal").onclick = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    chosenGoal = Number(button.dataset.g);
    [...byId("goal").children].forEach((b) => b.setAttribute("aria-pressed", b === button));
  };
  byId("setOk").onclick = confirmSetup;

  byId("pQs").onclick = (event) => {
    const chip = event.target.closest(".chip");
    if (chip) answerQuestion(chip);
  };
  byId("pOk").onclick = () => placeCurrentTopic(placementLevel(answers));
  byId("pSkip").onclick = () => placeCurrentTopic(1);

  byId("toSetup").onclick = () => {
    state.setup = false;
    refresh(); // bewusst nicht speichern: App schließen = abbrechen
  };
}
