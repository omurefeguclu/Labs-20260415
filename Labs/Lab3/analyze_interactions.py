"""Analyze exported interaction logs for ergonomic patterns.
If interaction_log.json contains JSON lines, this script summarizes them.
"""
import json
from pathlib import Path

log_path = Path("interaction_log.json")
if not log_path.exists():
    print("No log file found yet.")
    raise SystemExit(0)

content = log_path.read_text(encoding="utf-8").strip()
if not content:
    print("Log is empty.")
    raise SystemExit(0)

entries = []
for line in content.splitlines():
    entries.append(json.loads(line))

avg_keys = sum(e.get("keysPressed", 0) for e in entries) / len(entries)
avg_chars = sum(e.get("chars", 0) for e in entries) / len(entries)
print({
    "sessions": len(entries),
    "avg_keys": round(avg_keys, 1),
    "avg_chars": round(avg_chars, 1),
    "high_contrast_usage": sum(1 for e in entries if e.get("highContrast")),
})
