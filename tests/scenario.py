"""Regressions-Szenario: klickt alle Funktionen durch und schreibt eine Spur
(sichtbare Texte + gespeicherter Zustand) nach jedem Schritt. Läuft gegen
alte und neue Version; die Spuren müssen gleich sein."""
import json, sys, datetime as dt, base64
from playwright.sync_api import sync_playwright

PORT = sys.argv[1]; OUT = sys.argv[2]
TRACE_JS = r"""() => {
  const n = s => s == null ? null : s.replace(/\s+/g, ' ').trim();
  const t = id => { const e = document.getElementById(id); return e ? n(e.textContent) : null; };
  const vis = id => { const e = document.getElementById(id); return !!e && !e.hidden && e.offsetParent !== null; };
  const toast = document.getElementById('toast');
  return {
    screens: ['intro','setup','place','hd','main','nav'].filter(vis),
    view: [...document.querySelectorAll('.view.on')].map(v => v.id),
    hdTitle: t('hdTitle'),
    setup: t('areas'), place: vis('place') ? t('place') : null,
    ch: t('ch'), rev: t('rev'),
    week: [t('ringTxt'), t('wkTitle'), t('wkSub'), t('days'), document.getElementById('ringFg')?.getAttribute('stroke-dashoffset')],
    lad: t('ladders'), owns: t('owns'), erk: t('erk'), data: t('dataBox'),
    facts: t('facts'), tools: t('tools'),
    toast: window.__toasts.splice(0),
    st: JSON.parse(localStorage.getItem('mutprobe') || 'null'),
  };
}"""

trace = []
def snap(pg, label):
    pg.wait_for_timeout(450)
    trace.append({"step": label, **pg.evaluate(TRACE_JS)})

def at(pg, y, m, d, h=10):
    pg.clock.set_fixed_time(dt.datetime(y, m, d, h, 0, 0))

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, accept_downloads=True)
    ctx.add_init_script("""Math.random = () => 0.3; window.__toasts = [];
document.addEventListener('DOMContentLoaded', () => { const t = document.getElementById('toast');
  new MutationObserver(() => { const s = t.querySelector('span'); if (s && t.classList.contains('on')) { const m = s.textContent; if (window.__toasts.at(-1) !== m) window.__toasts.push(m); } })
    .observe(t, { childList: true, subtree: true, attributes: true }); });""")
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    url = f"http://localhost:{PORT}/"
    at(pg, 2026, 12, 3)  # Donnerstag
    pg.goto(url); pg.evaluate("localStorage.clear()"); pg.reload()
    snap(pg, "start/intro")
    pg.click("#iNext"); snap(pg, "intro weiter")
    pg.click("#iSkip"); snap(pg, "intro übersprungen")

    # Themenwahl
    for a in ["0", "2", "10"]: pg.click(f'.ar[data-a="{a}"]')
    pg.click('.ar[data-a="4"]'); snap(pg, "viertes Thema abgelehnt")
    pg.click('.ar[data-a="2"]'); pg.click('.ar[data-a="3"]')  # Telefon weg, Erzählen dazu
    pg.click('#goal [data-g="3"]'); pg.click("#setOk"); snap(pg, "einstufung 1")
    # Thema 0: easy, easy, geht so -> Stufe 6 ; Thema 3: geht so -> 2 ; Thema 10: überspringen
    for q, v in [(0, 0), (1, 0), (2, 1)]: pg.click(f'#pQs [data-q="{q}"] [data-v="{v}"]')
    pg.click("#pOk"); snap(pg, "einstufung 2")
    for q, v in [(0, 1), (1, 2), (2, 2)]: pg.click(f'#pQs [data-q="{q}"] [data-v="{v}"]')
    pg.click("#pOk"); snap(pg, "einstufung 3")
    pg.click("#pSkip"); snap(pg, "heute auswahl")

    # Challenge 1: Thema 10 Stufe 1, komplett
    pg.click('.opt[data-a="10"] >> nth=1'); snap(pg, "gewählt")
    pg.click("#backPick"); snap(pg, "zurück zur auswahl")
    pg.click('.opt >> nth=0'); snap(pg, "gewählt 2")
    pg.fill("#fearIn", "8"); pg.dispatch_event("#fearIn", "input")
    pg.click('#fearChips [data-f="0"]'); pg.click('#fearChips [data-f="3"]'); pg.click('#fearChips [data-f="0"]')
    pg.click(".plan summary"); pg.click('#planQ [data-p="Nach der Schule"]'); snap(pg, "pre ausgefüllt")
    pg.click("#goBtn"); snap(pg, "go")
    pg.click("#helpBtn"); snap(pg, "hilfe 1")
    pg.click('#helpBox [data-h="1"]'); snap(pg, "hilfe 2")
    pg.click('#helpBox [data-h="2"]'); snap(pg, "hilfe 3")
    pg.click('#helpBox [data-h="x"]'); snap(pg, "hilfe zu")
    pg.click("#doneBtn"); snap(pg, "post")
    pg.click("#backBtn"); pg.click("#doneBtn")
    pg.fill("#realIn", "3"); pg.dispatch_event("#realIn", "input"); snap(pg, "post teilweise")
    pg.click('[data-k="came"] [data-v="2"]'); pg.click('[data-k="rat"] [data-v="2"]'); pg.click('[data-k="hard"] [data-v="0"]')
    pg.fill("#noteIn", "Ging leichter als gedacht"); pg.click("#saveBtn"); snap(pg, "gespeichert, zu leicht -> hoch")

    # Challenge 2: kleinerer Schritt + nicht geklappt mit hoher Nervosität
    pg.click("#moreBtn"); snap(pg, "noch eine")
    pg.click('.opt[data-a="3"] >> nth=0')
    pg.fill("#fearIn", "9"); pg.dispatch_event("#fearIn", "input"); pg.click("#goBtn")
    pg.click("#smallBtn"); snap(pg, "kleinerer schritt")
    pg.fill("#fearIn", "9"); pg.dispatch_event("#fearIn", "input"); pg.click("#goBtn")
    pg.click("#skipBtn"); snap(pg, "nicht geklappt")
    pg.click("#toast button"); snap(pg, "rückgängig")
    pg.click("#skipBtn"); snap(pg, "nicht geklappt nochmal")

    # Challenge 3: passt zweimal -> hoch, dann zu schwer + Stufe runter
    for i, hard in enumerate([1, 1, 2]):
        pg.click('.opt >> nth=0') if pg.query_selector(".opt") else None
        pg.fill("#fearIn", "5"); pg.dispatch_event("#fearIn", "input"); pg.click("#goBtn")
        pg.click("#doneBtn"); pg.fill("#realIn", str(4 + i)); pg.dispatch_event("#realIn", "input")
        pg.click('[data-k="rat"] [data-v="1"]'); pg.click(f'[data-k="hard"] [data-v="{hard}"]')
        pg.click("#saveBtn"); snap(pg, f"runde {i} hard {hard}")
        if hard == 2 and pg.query_selector("#downBtn"):
            pg.click("#downBtn"); snap(pg, "stufe runter")
        pg.click("#moreBtn")

    # Eigene Challenge
    pg.click("#ownBtn"); snap(pg, "eigene offen")
    pg.fill("#ownT", "Trainer um Feedback bitten"); pg.dispatch_event("#ownT", "input")
    pg.select_option("#ownA", "3"); pg.click("#ownOk"); snap(pg, "eigene übernommen")
    pg.fill("#fearIn", "6"); pg.dispatch_event("#fearIn", "input"); pg.click("#goBtn")
    pg.click("#smallBtn"); snap(pg, "eigene kleiner")

    # Leiter
    pg.click('#nav [data-v="leiter"]'); snap(pg, "leiter")
    pg.click('#owns [data-use="0"]'); snap(pg, "eigene von leiter")
    pg.click('#nav [data-v="leiter"]'); pg.click('#owns [data-del="0"]'); snap(pg, "gelöscht")
    pg.click("#toast button"); snap(pg, "löschen rückgängig")

    # Erkenntnisse
    pg.click('#nav [data-v="erk"]'); snap(pg, "erkenntnisse")
    pg.fill("#momIn", "x"); pg.click("#momOk"); snap(pg, "moment zu kurz")
    pg.fill("#momIn", "Im Bus geredet"); pg.press("#momIn", "Enter"); snap(pg, "moment dazu")
    pg.click("#shareBtn"); snap(pg, "teilen")
    with pg.expect_download() as dl: pg.click("#bkSave")
    backup = open(dl.value.path()).read(); snap(pg, "backup gesichert")

    # Wissen
    pg.click('#nav [data-v="wissen"]'); snap(pg, "wissen")
    pg.click('#wSeg [data-s="facts"]'); snap(pg, "fakten")
    pg.click("#replay"); snap(pg, "intro erneut"); pg.click("#iSkip")

    # Wochenrückblick am Montag
    at(pg, 2026, 12, 7); pg.reload(); pg.click('#nav [data-v="heute"]'); snap(pg, "montag")
    pg.click("#revOk"); snap(pg, "rückblick leer")
    pg.fill("#revIn", "Öfter einfach anfangen"); pg.click("#revOk"); snap(pg, "rückblick gespeichert")
    pg.click('#nav [data-v="erk"]'); snap(pg, "tagebuch mit rückblick")

    # Themen ändern
    pg.click("#toSetup"); snap(pg, "themen ändern")
    pg.click('.ar[data-a="10"]'); pg.click('.ar[data-a="6"]'); pg.click("#setOk"); snap(pg, "neues thema einstufen")
    pg.click("#pSkip"); snap(pg, "nach themenwechsel")

    # Backup laden (Datei aus vorher), dann ungültige Datei
    pg.click('#nav [data-v="erk"]')
    pg.set_input_files("#bkFile", files=[{"name": "b.json", "mimeType": "application/json", "buffer": backup.encode()}]); snap(pg, "backup geladen")
    pg.click("#toast button"); snap(pg, "laden rückgängig")
    pg.set_input_files("#bkFile", files=[{"name": "b.json", "mimeType": "application/json", "buffer": b"{\"x\":1}"}]); snap(pg, "ungültig")

    # Alter Stand von gestern: laufende Challenge bleibt, ausgewählte verfällt
    at(pg, 2026, 12, 8); pg.reload(); snap(pg, "nächster tag")

    # Alter gespeicherter Stand aus früherer Version (ohne neue Felder)
    old = {"setup": True, "seen": True, "areas": [1, 5], "goal": 4, "lvl": {"1": 3, "5": 1}, "pass": {"1": 1}, "log": [
        {"d": "2026-12-01", "a": 1, "l": 3, "v": 2, "fear": 7, "f": [1], "real": 2, "came": 2, "rat": 2, "hard": 1, "n": "Nein gesagt", "ts": 1},
        {"d": "2026-12-02", "a": 5, "l": 1, "skip": 1}],
        "cur": {"d": "2026-12-08", "a": 1, "l": 3, "v": 1, "ph": "pre", "fear": None, "f": []}}
    pg.evaluate("s => localStorage.setItem('mutprobe', JSON.stringify(s))", old); pg.reload(); snap(pg, "alter stand")
    for v in ["leiter", "erk", "wissen"]:
        pg.click(f'#nav [data-v="{v}"]'); snap(pg, "alter stand " + v)

    trace.append({"errors": errors})
    json.dump(trace, open(OUT, "w"), ensure_ascii=False, indent=1)
    print(len(trace), "Schritte, Fehler:", errors)
    b.close()
