"""Lab 8 compliance checker for sample display records."""
import json
from pathlib import Path

sample = [
    {"contrast": 5.2, "font_px": 16, "glare": 2},
    {"contrast": 3.8, "font_px": 14, "glare": 6},
]
Path("display_samples.json").write_text(json.dumps(sample, indent=2), encoding="utf-8")

rows = json.loads(Path("display_samples.json").read_text(encoding="utf-8"))
for row in rows:
    row["compliant"] = row["contrast"] >= 4.5 and row["font_px"] >= 12 and row["glare"] <= 5

print(json.dumps({"total": len(rows), "compliant": sum(1 for r in rows if r["compliant"]), "rows": rows}, indent=2))
