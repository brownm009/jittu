"""Vergleicht alte und neue Spur. Bekannte, gewollte Unterschiede werden vorher herausgerechnet."""
import json, re, sys
old = json.load(open(sys.argv[1])); new = json.load(open(sys.argv[2]))
def norm(v):
    if isinstance(v, str):
        v = v.replace("Wie fang ich an?", "")  # KI-Knopf entfernt (lief nur in Claude-Artefakten)
        return re.sub(r"\s+", "", v)
    if isinstance(v, list): return [norm(x) for x in v]
    if isinstance(v, dict):
        d = {k: norm(x) for k, x in v.items()}
        for k in ("reviews", "placed"):  # fehlend == leer
            if d.get(k) == {}: d.pop(k)
        return d
    return v
bad = 0
for a, b in zip(old, new):
    a, b = norm(a), norm(b)
    for k in sorted(set(a) | set(b)):
        if a.get(k) != b.get(k):
            bad += 1
            print(f"[{a.get('step')}] {k}:\n  alt: {str(a.get(k))[:300]}\n  neu: {str(b.get(k))[:300]}")
print("Schritte:", len(old), len(new), "| Unterschiede:", bad)
