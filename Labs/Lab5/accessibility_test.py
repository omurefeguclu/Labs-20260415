"""Lab 5 accessibility checks (requires selenium + axe-selenium-python optional)."""
from pathlib import Path

checks = {
    "has_skip_link": "skip" in Path("accessible.html").read_text(encoding="utf-8").lower(),
    "has_aria_live": "aria-live" in Path("accessible.html").read_text(encoding="utf-8").lower(),
    "has_alt_text": "alt=" in Path("accessible.html").read_text(encoding="utf-8").lower(),
}
print(checks)
