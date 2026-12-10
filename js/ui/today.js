// Die Challenge-Karte auf "Heute". Ablauf einer Challenge (state.cur.ph):
//
//   pick → aussuchen
//   pre  → Nervosität + Befürchtung vorher, optional Wenn-dann-Plan
//   go   → raus und machen (60-Sek.-Hilfe, kleinerer Schritt, abbrechen)
//   post → wie war's wirklich?
//   done → Vergleich Erwartung vs. Realität

import { TOPICS } from "../data/topics.js";
import { FEARS, RATINGS, DIFFICULTIES, FEAR_CAME_TRUE, PLAN_SUGGESTIONS } from "../data/texts.js";
import { state, save, commit, snapshot, restore } from "../core/store.js";
import {
  MAX_LEVEL,
  challengeAt,
  challengeOf,
  newAttempt,
  newPickAttempt,
  ensureCurrentAttempt,
  pickOptions,
  smallerStep,
  recordResult,
  recordSkip,
  canOfferLevelDown,
  levelDown,
  unlockedFactCount,
} from "../core/progress.js";
import { byId, escapeHtml, toast, selectChip, updateSlider } from "./dom.js";
import { startHelp } from "./help.js";
import { toolHtml } from "./knowledge.js";

const card = () => byId("ch");
const find = (selector) => card().querySelector(selector);

let ownFormOpen = false;

// ---------- Rendern ----------

export function renderToday() {
  if (ensureCurrentAttempt()) save();
  const attempt = state.cur;
  const html = {
    pick: pickHtml,
    pre: preHtml,
    go: goHtml,
    post: postHtml,
    done: doneHtml,
  }[attempt.ph](attempt);
  card().innerHTML = html;
  // Balken im Ergebnis wachsen lassen (CSS-Transition von 0 auf die Zielbreite).
  requestAnimationFrame(() =>
    card()
      .querySelectorAll(".rb i")
      .forEach((bar) => (bar.style.width = bar.style.getPropertyValue("--w"))),
  );
  BINDERS[attempt.ph](attempt);
}

function headerHtml(attempt) {
  const { text, tip } = challengeOf(attempt);
  const isOwn = attempt.cu != null;
  const stepLabel = {
    pre: "Schritt 1 von 3",
    go: "Schritt 2 von 3",
    post: "Schritt 3 von 3",
    done: "Erledigt",
  };
  return `<div class="meta"><span>${escapeHtml(TOPICS[attempt.a].name)} · ${isOwn ? "Eigene" : `Stufe ${attempt.l}/${MAX_LEVEL}`}</span><span>${stepLabel[attempt.ph]}</span></div>
<h2>${escapeHtml(text)}</h2><p class="tip">${escapeHtml(tip)}</p>`;
}

function chipsHtml(labels, attribute, isPressed = () => false) {
  return labels
    .map(
      (label, i) =>
        `<button class="chip" ${attribute}="${i}" aria-pressed="${isPressed(i)}">${escapeHtml(label)}</button>`,
    )
    .join("");
}

function sliderHtml(id, value, label) {
  const isSet = value != null;
  return `<div class="sld"><input type="range" min="0" max="10" step="1" value="${value ?? 5}" id="${id}In" class="${isSet ? "" : "unset"}" style="--p:${isSet ? value * 10 : 0}%" aria-label="${label}, 0 entspannt bis 10 Panik"><b id="${id}Out">${value ?? "–"}</b></div>
<div class="scale"><span>0 · entspannt</span><span>10 · Panik</span></div>`;
}

function ownFormHtml(defaultTopic) {
  if (!ownFormOpen) return "";
  const options = state.areas
    .map(
      (topic) =>
        `<option value="${topic}" ${topic === defaultTopic ? "selected" : ""}>${escapeHtml(TOPICS[topic].name)}</option>`,
    )
    .join("");
  return `<div class="ownf">
  <label for="ownT">Was willst du dich trauen?</label><input id="ownT" maxlength="120" placeholder="z. B. Trainer um Feedback bitten">
  <label for="ownA">Thema</label><select id="ownA">${options}</select>
  <button class="pri" id="ownOk" disabled>Übernehmen</button>
  <p class="small" style="margin:0">Wird gespeichert – du findest sie später unter „Leiter“.</p>
</div>`;
}

function pickHtml(attempt) {
  const options = pickOptions()
    .map(
      ({ a, l, v }) =>
        `<button class="opt" data-a="${a}" data-l="${l}" data-v="${v}"><small>${escapeHtml(TOPICS[a].name)} · Stufe ${l}/${MAX_LEVEL}</small><b>${escapeHtml(challengeAt(a, l, v).text)}</b></button>`,
    )
    .join("");
  return `<div class="meta"><span>Heute</span><span>Aussuchen</span></div>
<h2>Was traust du dich heute?</h2><p class="tip">Such dir eine aus. Danach schätzt du ein, wie nervös sie dich macht.</p>
<div class="opts" id="opts">${options}</div>
<div class="acts"><button class="ghost" id="ownBtn">${ownFormOpen ? "Abbrechen" : "Eigene Challenge"}</button></div>
${ownFormHtml(attempt.a)}`;
}

function preHtml(attempt) {
  const fearUnset = attempt.fear == null;
  return `${headerHtml(attempt)}
<div class="step"><h4>Wie nervös macht dich das gerade?</h4>${sliderHtml("fear", attempt.fear, "Nervosität vorher")}</div>
<div class="step"><h4>Was befürchtest du?</h4><div class="chips" id="fearChips">${chipsHtml(FEARS, "data-f", (i) => attempt.f.includes(i))}</div></div>
<div class="step"><details class="plan" ${attempt.plan ? "open" : ""}><summary>Wann und wo machst du's?<span>Plan machen</span></summary>
  <input class="txt" id="planIn" maxlength="140" value="${escapeHtml(attempt.plan || "")}" placeholder="Wenn ich … bin, dann …" aria-label="Wann und wo du die Challenge machst">
  <div class="chips qc" id="planQ">${PLAN_SUGGESTIONS.map((s) => `<button class="chip" data-p="${escapeHtml(s)}" aria-pressed="false">${s}</button>`).join("")}</div>
  <p class="small">Ein konkreter Plan macht's deutlich wahrscheinlicher, dass du's wirklich durchziehst.</p>
</details></div>
${fearUnset ? `<p class="need" id="needPre">Schieb den Regler auf deinen Wert.</p>` : ""}
<div class="acts"><button class="go" id="goBtn" ${fearUnset ? "disabled" : ""}>Vorhersage speichern</button><button class="ghost" id="backPick">Andere aussuchen</button></div>`;
}

function goHtml(attempt) {
  const fears = attempt.f.length
    ? " · Befürchtung: " + attempt.f.map((i) => escapeHtml(FEARS[i])).join(", ")
    : "";
  const plan = attempt.plan ? `<br>Dein Plan: <b>${escapeHtml(attempt.plan)}</b>` : "";
  const topic = TOPICS[attempt.a];
  return `${headerHtml(attempt)}
<div class="pred">Deine Vorhersage: Nervosität <b>${attempt.fear}/10</b>${fears}${plan}</div>
<div class="acts"><button class="go" id="doneBtn">Gemacht – eintragen</button><button class="ghost" id="helpBtn">60-Sek.-Hilfe</button><button class="ghost" id="smallBtn">Kleinerer Schritt</button><button class="ghost" id="skipBtn">Hat heute nicht geklappt</button></div>
<div id="helpBox"></div>
<details class="tool-in"><summary>Werkzeuge für „${escapeHtml(topic.name)}“</summary>${topic.tools.map(toolHtml).join("")}</details>`;
}

function postHtml(attempt) {
  const question = (title, key, labels) =>
    `<div class="step"><h4>${title}</h4><div class="chips" data-k="${key}">${chipsHtml(labels, "data-v")}</div></div>`;
  return `${headerHtml(attempt)}
<div class="step"><h4>Wie nervös warst du wirklich, als es so weit war?</h4>${sliderHtml("real", null, "Nervosität wirklich")}</div>
${attempt.f.length ? question("Ist deine Befürchtung eingetreten?", "came", FEAR_CAME_TRUE) : ""}
${question("Wie lief's?", "rat", RATINGS)}
${question("Wie schwer war die Stufe?", "hard", DIFFICULTIES)}
<div class="step"><h4>Was lief besser als erwartet? (optional)</h4><textarea id="noteIn" maxlength="300" placeholder="Ein Satz reicht."></textarea></div>
<p class="need" id="needPost">Noch offen: wie nervös du wirklich warst, wie es lief und wie schwer es war.</p>
<div class="acts"><button class="go" id="saveBtn" disabled>Speichern</button><button class="ghost" id="backBtn">Zurück</button></div>`;
}

function doneHtml(attempt) {
  const entry = state.log[state.log.length - 1] || {};
  const difference = (entry.fear ?? 0) - (entry.real ?? 0);
  let verdict = "War härter als gedacht – und du hast es trotzdem gemacht.";
  if (difference > 0) verdict = `Dein Kopf hat um ${difference} Punkte übertrieben.`;
  else if (difference === 0) verdict = "Genau richtig eingeschätzt.";

  const bar = (label, value, extraClass = "") =>
    `<div class="rb"><span>${label}</span><div><i ${extraClass} style="--w:${(value || 0) * 10}%"></i></div><b>${value ?? "–"}</b></div>`;
  const offerDown = canOfferLevelDown(entry);
  return `${headerHtml(attempt)}
<div class="res">${bar("Erwartet", entry.fear)}${bar("Wirklich", entry.real, 'class="y"')}</div>
<div class="verdict">${verdict}</div>
${entry.came != null ? `<p class="tip">Befürchtung eingetreten: ${FEAR_CAME_TRUE[entry.came]}</p>` : ""}
${offerDown ? `<div class="pred">War zu schwer? Kein Problem – kleinere Schritte bringen genauso viel.</div>` : ""}
<div class="acts"><button class="go" id="moreBtn">Noch eine Challenge</button>${offerDown ? `<button class="ghost" id="downBtn">Nächstes Mal eine Stufe leichter</button>` : ""}</div>`;
}

// ---------- Ereignisse ----------

/** Laufende Challenge ersetzen und Karte neu zeichnen. */
function setAttempt(attempt) {
  state.cur = attempt;
  save();
  renderToday();
}

/** Eigene Challenge starten (auch aus der Leiter). */
export function startOwnChallenge(index) {
  const own = state.custom[index];
  if (!own) return;
  const topic = state.areas.includes(own.a) ? own.a : state.areas[0];
  state.cur = { ...newAttempt(topic), cu: index };
  commit();
}

function bindOwnForm() {
  find("#ownBtn").onclick = () => {
    ownFormOpen = !ownFormOpen;
    renderToday();
    if (ownFormOpen) setTimeout(() => find("#ownT")?.focus(), 50);
  };
  const input = find("#ownT");
  if (!input) return;
  input.oninput = () => (find("#ownOk").disabled = input.value.trim().length < 4);
  find("#ownOk").onclick = () => {
    const text = input.value.trim();
    if (text.length < 4) return;
    state.custom.push({ t: text, a: Number(find("#ownA").value) });
    ownFormOpen = false;
    startOwnChallenge(state.custom.length - 1);
    toast("Eigene Challenge gespeichert");
  };
}

function bindPick() {
  find("#opts").onclick = (event) => {
    const option = event.target.closest(".opt");
    if (!option) return;
    const attempt = newAttempt(Number(option.dataset.a), Number(option.dataset.v));
    attempt.l = Number(option.dataset.l);
    ownFormOpen = false;
    setAttempt(attempt);
    window.scrollTo({ top: 0 });
  };
  bindOwnForm();
}

/** "Heute in der Pause" → "Wenn ich heute in der Pause bin, dann mach ich's." */
function planSentence(suggestion) {
  const situation = suggestion.charAt(0).toLowerCase() + suggestion.slice(1);
  return `Wenn ich ${situation} bin, dann mach ich's.`;
}

function bindPre(attempt) {
  find("#fearIn").oninput = (event) => {
    attempt.fear = Number(event.target.value);
    updateSlider(event.target, byId("fearOut"), attempt.fear);
    find("#goBtn").disabled = false;
    const hint = byId("needPre");
    if (hint) hint.hidden = true;
  };
  find("#fearChips").onclick = (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    const fear = Number(chip.dataset.f);
    attempt.f = attempt.f.includes(fear) ? attempt.f.filter((x) => x !== fear) : [...attempt.f, fear];
    chip.setAttribute("aria-pressed", attempt.f.includes(fear));
  };
  find("#planIn").oninput = (event) => {
    attempt.plan = event.target.value.trim();
    save();
  };
  find("#planQ").onclick = (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    attempt.plan = planSentence(chip.dataset.p);
    find("#planIn").value = attempt.plan;
    save();
    selectChip(find("#planQ"), chip);
  };
  find("#goBtn").onclick = () => {
    attempt.ph = "go";
    ownFormOpen = false;
    setAttempt(attempt);
    toast(attempt.plan ? "Plan steht. Jetzt raus und machen." : "Gespeichert. Jetzt raus und machen.");
  };
  find("#backPick").onclick = () => setAttempt(newPickAttempt());
}

function bindGo(attempt) {
  find("#doneBtn").onclick = () => {
    attempt.ph = "post";
    setAttempt(attempt);
  };
  find("#skipBtn").onclick = () => {
    const before = snapshot();
    const leveledDown = recordSkip(attempt);
    commit();
    toast(
      leveledDown ? "Kein Ding. Nächstes Mal eine Stufe leichter." : "Passiert. Morgen neuer Versuch.",
      () => restore(before),
    );
  };
  find("#smallBtn").onclick = () => {
    const { attempt: smaller, message } = smallerStep(attempt);
    setAttempt(smaller);
    toast(message);
  };
  find("#helpBtn").onclick = () => startHelp(attempt.a);
}

function bindPost(attempt) {
  const answers = {};
  const missingHint = byId("needPost");
  const check = () => {
    const missing = [];
    if (answers.real == null) missing.push("wie nervös du wirklich warst");
    if (answers.rat == null) missing.push("wie es lief");
    if (answers.hard == null) missing.push("wie schwer es war");
    find("#saveBtn").disabled = missing.length > 0;
    missingHint.hidden = !missing.length;
    missingHint.textContent = "Noch offen: " + missing.join(", ").replace(/, ([^,]*)$/, " und $1") + ".";
  };

  find("#realIn").oninput = (event) => {
    answers.real = Number(event.target.value);
    updateSlider(event.target, byId("realOut"), answers.real);
    check();
  };
  card()
    .querySelectorAll("[data-k]")
    .forEach((group) => {
      group.onclick = (event) => {
        const chip = event.target.closest(".chip");
        if (!chip) return;
        answers[group.dataset.k] = Number(chip.dataset.v);
        selectChip(group, chip);
        check();
      };
    });
  find("#backBtn").onclick = () => {
    attempt.ph = "go";
    setAttempt(attempt);
  };
  find("#saveBtn").onclick = () => {
    if (answers.real == null || answers.rat == null || answers.hard == null) return;
    const unlockedBefore = unlockedFactCount();
    const { leveledUp } = recordResult(attempt, {
      ...answers,
      note: (byId("noteIn").value || "").trim(),
    });
    commit();
    const newFact = unlockedFactCount() > unlockedBefore;
    let message = "Stark. Eingetragen.";
    if (leveledUp) message = `Stufe ${attempt.l + 1} freigeschaltet`;
    else if (newFact) message = "Neue Wissenskarte freigeschaltet";
    setTimeout(() => toast(message), 300);
  };
}

function bindDone() {
  find("#moreBtn").onclick = () => setAttempt(newPickAttempt());
  const downButton = find("#downBtn");
  if (!downButton) return;
  downButton.onclick = () => {
    const entry = state.log[state.log.length - 1];
    levelDown(entry.a, entry.l);
    commit();
    toast(`Okay – ${TOPICS[entry.a].name} geht bei Stufe ${state.lvl[entry.a]} weiter.`);
  };
}

const BINDERS = { pick: bindPick, pre: bindPre, go: bindGo, post: bindPost, done: bindDone };

export function hasRunningChallenge() {
  const phase = state.cur?.ph;
  return phase === "go" || phase === "post";
}
