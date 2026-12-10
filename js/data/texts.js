// Feste Auswahl-Texte der Oberfläche.
// Inhalte bearbeiten: siehe README, Abschnitt „Inhalte ändern“.

/** Mögliche Befürchtungen vor einer Challenge (Index wird gespeichert). */
export const FEARS = [
  "Peinliche Stille",
  "Die Person reagiert genervt",
  "Ich blamiere mich",
  "Ich werde abgelehnt",
  "Mir fällt nichts ein",
];

/** Antworten nach der Challenge (Index wird gespeichert). */
export const RATINGS = ["Unangenehm", "Okay", "Richtig gut"];
export const RATING_GREAT = 2;

export const DIFFICULTIES = ["Zu leicht", "Passt", "Zu schwer"];
export const DIFFICULTY = { TOO_EASY: 0, FITS: 1, TOO_HARD: 2 };

export const FEAR_CAME_TRUE = ["Ja", "Teilweise", "Nein"];
export const CAME_TRUE = { YES: 0, PARTLY: 1, NO: 2 };

/** Schnellauswahl für den Wenn-dann-Plan. */
export const PLAN_SUGGESTIONS = ["Heute in der Pause", "Nach der Schule", "Beim Einkaufen", "Beim Training"];

/** Antworten in der Einstufung. */
export const PLACEMENT_ANSWERS = ["Easy", "Geht so", "Eher nicht"];

/** Beruhigende Sätze für Schritt 3 der 60-Sekunden-Hilfe. */
export const CALM_SENTENCES = [
  "Die meisten mögen dich mehr, als du glaubst. Das ist gut erforscht.",
  "Du musst nur anfangen – nicht perfekt sein.",
  "Schlimmstenfalls ist es zehn Sekunden komisch. Dann ist es vorbei.",
  "Die anderen sind mit sich selbst beschäftigt, nicht mit dir.",
  "Nervös sein heißt nicht, dass es schiefgeht. Es heißt nur, dass es dir wichtig ist.",
];

export const OWN_CHALLENGE_TIP =
  "Deine eigene Challenge. Mach sie so klein, dass du sie heute wirklich schaffst.";
