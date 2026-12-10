// Kleine DOM-Hilfen, die alle Ansichten brauchen.

export const byId = (id) => document.getElementById(id);

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Text sicher in HTML einsetzen. Alles, was Nutzer tippen, MUSS hier durch. */
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

/** Kommazahl auf Deutsch: 2.5 → "2,5" */
export function formatDecimal(value) {
  return value.toFixed(1).replace(".", ",");
}

/** Bei einer Chip-Gruppe genau einen Chip als gewählt markieren. */
export function selectChip(group, selected) {
  group.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", chip === selected));
}

let toastTimer;

/**
 * Kurze Meldung unten am Bildschirm. Mit `undo` erscheint ein "Rückgängig"-Knopf
 * (statt Bestätigungsdialogen – die nerven am Handy).
 */
export function toast(message, undo) {
  const box = byId("toast");
  box.innerHTML = "";
  const text = document.createElement("span");
  text.textContent = message;
  box.appendChild(text);
  if (undo) {
    const button = document.createElement("button");
    button.textContent = "Rückgängig";
    button.onclick = () => {
      undo();
      box.classList.remove("on");
    };
    box.appendChild(button);
  }
  box.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("on"), undo ? 6000 : 2800);
}

/** Schieberegler 0–10 aktualisieren (Füllung + Zahl daneben). */
export function updateSlider(input, output, value) {
  input.style.setProperty("--p", value * 10 + "%");
  input.classList.remove("unset");
  output.textContent = value;
}
