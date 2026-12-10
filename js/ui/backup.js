// "Deine Daten": Backup als JSON-Datei sichern und wieder laden.
// Ohne Konto ist das der einzige Weg, Daten aufs neue Handy mitzunehmen.

import { state, save, snapshot, restore, replaceState } from "../core/store.js";
import { today } from "../core/dates.js";
import { byId, toast } from "./dom.js";

const BACKUP_FORMAT = { app: "jittu", v: 1 };

export function renderBackup() {
  byId("dataBox").innerHTML =
    `<div class="data"><h3>Deine Daten</h3><p class="small" style="margin:0">Alles liegt nur auf diesem Handy. Sicher dir ab und zu ein Backup – sonst ist bei neuem Handy oder gelöschten Browserdaten alles weg.</p>
<div class="row"><button id="bkSave">Backup sichern</button><button id="bkLoad">Backup laden</button></div><input type="file" id="bkFile" accept=".json,application/json" hidden>
${state.lastBackup ? `<p class="small">Letztes Backup: ${state.lastBackup}</p>` : ""}</div>`;
  byId("bkSave").onclick = saveBackup;
  byId("bkLoad").onclick = () => byId("bkFile").click();
  byId("bkFile").onchange = loadBackup;
}

/** Am Handy über das Teilen-Menü (z. B. in Dateien oder per Mail), sonst als Download. */
async function saveBackup() {
  state.lastBackup = today();
  save();
  const json = JSON.stringify({ ...BACKUP_FORMAT, at: new Date().toISOString(), st: state }, null, 1);
  const fileName = `jittu-backup-${today()}.json`;
  const file = new File([json], fileName, { type: "application/json" });

  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "Jittu Backup" });
      renderBackup();
      toast("Backup gesichert");
      return;
    }
  } catch (error) {
    if (error && error.name === "AbortError") return; // Teilen abgebrochen
  }

  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 1000);
  renderBackup();
  toast("Backup heruntergeladen");
}

function isValidBackup(data) {
  const saved = data && data.st;
  return Boolean(saved && Array.isArray(saved.log) && Array.isArray(saved.areas));
}

function loadBackup(event) {
  const input = event.target;
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!isValidBackup(data)) throw new Error("keine Jittu-Datei");
      const before = snapshot();
      replaceState(data.st);
      const count = data.st.log.filter((entry) => !entry.skip).length;
      toast(`Backup geladen (${count} Challenges)`, () => restore(before));
    } catch {
      toast("Das ist keine gültige Jittu-Backup-Datei.");
    }
    input.value = ""; // dieselbe Datei nochmal wählen können
  };
  reader.readAsText(file);
}
