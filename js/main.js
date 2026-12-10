// Einstiegspunkt: verbindet die Ansichten, steuert welcher Bildschirm sichtbar ist
// und zeichnet nach jeder gespeicherten Änderung neu.

import { state, onCommit } from "./core/store.js";
import { today } from "./core/dates.js";
import { byId } from "./ui/dom.js";
import { initIntro, showIntro } from "./ui/intro.js";
import { initSetup, renderSetup } from "./ui/setup.js";
import { renderWeek, renderReview } from "./ui/week.js";
import { renderToday } from "./ui/today.js";
import { initLadder, renderLadder } from "./ui/ladder.js";
import { renderInsights } from "./ui/insights.js";
import { renderBackup } from "./ui/backup.js";
import { initKnowledge, renderFacts, renderTools } from "./ui/knowledge.js";

const VIEWS = ["heute", "leiter", "erk", "wissen"];
let currentView = "heute";

function renderAll() {
  renderWeek();
  renderReview();
  renderToday();
  renderLadder();
  renderInsights();
  renderBackup();
  renderFacts();
  renderTools();
}

/** Zeigt Themenwahl oder App – und beim ersten Start das Intro darüber. */
function route() {
  const ready = state.setup;
  byId("setup").hidden = ready;
  byId("place").hidden = true;
  for (const id of ["hd", "main", "nav"]) byId(id).hidden = !ready;
  if (ready) renderAll();
  else renderSetup();
  if (!state.seen) showIntro();
}

function showView(button) {
  currentView = button.dataset.v;
  byId("nav")
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-current", b === button));
  for (const view of VIEWS) byId("v-" + view).classList.toggle("on", view === currentView);
  byId("hdTitle").textContent = currentView === "heute" ? "Heute" : "Jittu";
  byId("hd").classList.toggle("sub", currentView !== "heute");
  renderAll();
  scrollTo(0, 0);
}

/** Um Mitternacht: neuer Tag → neue Auswahl, Wochenkarte aktualisieren. */
function watchDayChange() {
  let lastDay = today();
  setInterval(() => {
    if (today() === lastDay) return;
    lastDay = today();
    if (state.setup) renderAll();
  }, 60_000);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

initIntro();
initSetup();
initLadder();
initKnowledge();
byId("nav").onclick = (event) => {
  const button = event.target.closest("button");
  if (button) showView(button);
};
onCommit(route);
watchDayChange();
registerServiceWorker();
route();
