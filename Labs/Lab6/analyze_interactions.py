"""Analyze interaction log entries (JSON lines expected)."""
import json
from pathlib import Path

p = Path("interaction_metrics.jsonl")
if not p.exists():
    print("No metrics file yet.")
else:
    rows = [json.loads(line) for line in p.read_text(encoding="utf-8").splitlines() if line.strip()]
    print({
        "sessions": len(rows),
        "avg_drag_actions": round(sum(r.get("dragActions", 0) for r in rows) / max(len(rows), 1), 2),
        "undo_rate": round(sum(r.get("undoCount", 0) for r in rows) / max(len(rows), 1), 2),
    })
