// 60-Sekunden-Hilfe kurz vor der Challenge: atmen → erster Satz → beruhigender Gedanke.

import { TOPICS } from "../data/topics.js";
import { CALM_SENTENCES } from "../data/texts.js";
import { byId, escapeHtml } from "./dom.js";

const BREATHS = 3;
const INHALE_MS = 4000;
const BREATH_MS = 10000; // 4 s ein, 6 s aus

let timers = [];

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function stepBreathe() {
  return `<div class="hs">1 von 3 · Atmen</div><h4>Atme mit dem Kreis</h4><div class="breath" id="br" aria-hidden="true"></div><p id="brT">Ein …</p>
<div class="hb"><button class="k" data-h="x">Schließen</button><button class="n" data-h="1">Weiter</button></div>`;
}

function stepFirstSentence(topic) {
  // Das erste Werkzeug eines Themas liefert immer einen guten Einstiegssatz.
  const tool = TOPICS[topic].tools[0];
  const title = tool ? escapeHtml(tool.title) : "Einfach anfangen";
  const example = tool ? escapeHtml(tool.example) : "„Hallo, darf ich kurz was fragen?“";
  return `<div class="hs">2 von 3 · Dein erster Satz</div><h4>${title}</h4><p>${example}</p>
<div class="hb"><button class="k" data-h="0">Zurück</button><button class="n" data-h="2">Weiter</button></div>`;
}

function stepCalm() {
  const sentence = CALM_SENTENCES[Math.floor(Math.random() * CALM_SENTENCES.length)];
  return `<div class="hs">3 von 3 · Denk dran</div><h4>${escapeHtml(sentence)}</h4>
<div class="hb"><button class="n" data-h="x">Los – ich mach's</button></div>`;
}

/** Kreis wächst beim Einatmen, schrumpft beim Ausatmen – dreimal. */
function breathe() {
  const circle = byId("br");
  const label = byId("brT");
  if (!circle) return;
  let done = 0;
  const cycle = () => {
    if (!byId("br")) return; // Hilfe wurde inzwischen geschlossen
    if (done >= BREATHS) {
      label.textContent = "Gut. Weiter zum ersten Satz.";
      return;
    }
    circle.className = "breath in";
    label.textContent = "Einatmen … 4";
    timers.push(
      setTimeout(() => {
        circle.className = "breath out";
        label.textContent = "Ausatmen … 6";
      }, INHALE_MS),
    );
    timers.push(
      setTimeout(() => {
        done++;
        cycle();
      }, BREATH_MS),
    );
  };
  // Zwei Frames warten, damit die CSS-Animation vom Startzustand aus läuft.
  requestAnimationFrame(() => requestAnimationFrame(cycle));
}

/** Öffnet die Hilfe im Element #helpBox der Challenge-Karte. */
export function startHelp(topic) {
  clearTimers();
  const box = byId("helpBox");
  if (!box) return;
  const steps = [stepBreathe, () => stepFirstSentence(topic), stepCalm];

  const show = (index) => {
    clearTimers();
    box.innerHTML = `<div class="help" role="dialog" aria-label="60-Sekunden-Hilfe">${steps[index]()}</div>`;
    if (index === 0) breathe();
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  box.onclick = (event) => {
    const button = event.target.closest("[data-h]");
    if (!button) return;
    if (button.dataset.h === "x") {
      clearTimers();
      box.innerHTML = "";
      return;
    }
    show(Number(button.dataset.h));
  };

  show(0);
}
