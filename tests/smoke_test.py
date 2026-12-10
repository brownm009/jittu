"""Schnelltest vor jedem Push: python3 tests/smoke_test.py

Prüft:
1. Jede App-Datei steht in sw.js (sonst fehlt sie offline).
2. Ein kompletter Challenge-Durchlauf inkl. Stufenaufstieg.
3. Die App startet offline nach dem ersten Besuch.
4. Keine JavaScript-Fehler.
"""
import pathlib, re, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PORT = 8790
failures = []


def check(condition, message):
    print(("ok   " if condition else "FEHLER ") + message)
    if not condition:
        failures.append(message)


def check_offline_file_list():
    listed = set(re.findall(r'"\./([^"]+)"', (ROOT / "sw.js").read_text()))
    files = {str(p.relative_to(ROOT)) for p in [*ROOT.glob("js/**/*.js"), *ROOT.glob("css/*.css")]}
    missing = sorted(files - listed)
    check(not missing, "alle App-Dateien in sw.js" + (f" – fehlt: {missing}" if missing else ""))


def run_flow(page):
    page.goto(f"http://localhost:{PORT}/")
    page.evaluate("localStorage.clear()")
    page.reload()
    page.click("#iSkip")
    page.click('.ar[data-a="0"]')
    page.click("#setOk")
    page.click("#pSkip")
    check(page.locator(".opt").count() == 4, "1 Thema → 4 Vorschläge")

    page.click(".opt >> nth=0")
    page.fill("#fearIn", "7")
    page.dispatch_event("#fearIn", "input")
    page.click("#goBtn")
    page.click("#doneBtn")
    page.fill("#realIn", "3")
    page.dispatch_event("#realIn", "input")
    page.click('[data-k="rat"] [data-v="2"]')
    page.click('[data-k="hard"] [data-v="0"]')  # zu leicht → Stufe hoch
    page.click("#saveBtn")
    check("übertrieben" in page.inner_text("#ch"), "Vergleich nach dem Eintragen")
    level = page.evaluate("JSON.parse(localStorage.getItem('mutprobe')).lvl[0]")
    check(level == 2, f"„Zu leicht“ hebt die Stufe (ist {level})")


def run_offline(browser):
    context = browser.new_context()
    page = context.new_page()
    page.goto(f"http://localhost:{PORT}/")
    page.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller", timeout=10000)
    page.reload()
    context.set_offline(True)
    page.reload()
    page.wait_for_selector("#intro:not([hidden]), #setup:not([hidden])", timeout=5000)
    check(True, "App startet offline")
    context.close()


def main():
    check_offline_file_list()
    server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=ROOT,
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(viewport={"width": 390, "height": 844})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            run_flow(page)
            run_offline(browser)
            check(not errors, "keine JavaScript-Fehler" + (f": {errors}" if errors else ""))
            browser.close()
    finally:
        server.terminate()
    print("\nFERTIG –", "alles grün" if not failures else f"{len(failures)} Fehler")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
