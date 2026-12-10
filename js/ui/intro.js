// Intro: 5 Folien mit Fakten, beim ersten Start und über "Intro nochmal ansehen".

import { state, commit } from "../core/store.js";
import { byId } from "./dom.js";

const ZERO_SLIDE = 1; // Folie mit dem Zähler 25 % → 0

let current = 0;
let slides;

function markSlide() {
  [...slides.children].forEach((slide, i) => slide.classList.toggle("on", i === current));
  [...byId("iDots").children].forEach((dot, i) => (dot.className = i === current ? "a" : ""));
  const isLast = current === slides.children.length - 1;
  byId("iNext").textContent = isLast ? "Los geht's" : "Weiter";
  if (current === ZERO_SLIDE) countDownToZero();
}

/** Zählt sichtbar von 25 % auf 0 – "abgewiesen wurde: niemand". */
function countDownToZero() {
  const counter = byId("zero");
  let percent = 25;
  counter.textContent = percent + " %";
  const timer = setInterval(() => {
    percent = Math.max(0, percent - 1);
    counter.textContent = percent === 0 ? "0" : percent + " %";
    if (percent === 0) clearInterval(timer);
  }, 45);
}

function goToSlide(index) {
  slides.children[index].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
}

function finish() {
  byId("intro").hidden = true;
  state.seen = true;
  commit();
}

export function showIntro() {
  byId("intro").hidden = false;
  current = 0;
  slides.scrollLeft = 0;
  setTimeout(markSlide, 60);
}

export function initIntro() {
  slides = byId("slides");
  const count = slides.children.length;
  byId("iDots").innerHTML = "<i></i>".repeat(count);

  // Wischen: die Folie in der Mitte ist die aktuelle.
  slides.addEventListener(
    "scroll",
    () => {
      const index = Math.round(slides.scrollLeft / slides.clientWidth);
      if (index !== current) {
        current = index;
        markSlide();
      }
    },
    { passive: true },
  );

  byId("iNext").onclick = () => (current < count - 1 ? goToSlide(current + 1) : finish());
  byId("iSkip").onclick = finish;

  document.addEventListener("keydown", (event) => {
    if (byId("intro").hidden) return;
    if (event.key === "ArrowRight" && current < count - 1) goToSlide(current + 1);
    if (event.key === "ArrowLeft" && current > 0) goToSlide(current - 1);
  });
}
