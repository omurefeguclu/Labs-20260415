"""Lab 7 multi-method metrics and report generation."""
from dataclasses import dataclass, asdict
import json


@dataclass
class Session:
    success: float
    time_sec: float
    satisfaction: float


def score(s: Session) -> float:
    efficiency = max(0.0, 1 - s.time_sec / 120)
    sat_norm = (s.satisfaction - 1) / 6
    return round((0.4 * s.success + 0.3 * efficiency + 0.3 * sat_norm) * 100, 2)


def heuristic_flags() -> dict:
    return {
        "visibility_of_system_status": True,
        "error_prevention": True,
        "consistency": True,
        "accessibility_keyboard": True,
    }


if __name__ == "__main__":
    samples = [Session(1, 35, 6), Session(1, 50, 5), Session(0, 90, 3)]
    report = {
        "sessions": [{**asdict(s), "score": score(s)} for s in samples],
        "heuristics": heuristic_flags(),
        "recommendations": [
            "Reduce form fields for faster completion.",
            "Strengthen inline feedback for failed tasks.",
        ],
    }
    print(json.dumps(report, indent=2))
