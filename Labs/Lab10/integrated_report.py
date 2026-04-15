"""Lab 10 integrated report generator using prior-lab style metrics."""
import json


def build_report() -> dict:
    sections = {
        "usability": {"effectiveness": 0.91, "efficiency": 0.79, "satisfaction": 5.8},
        "accessibility": {"wcag_aa": True, "keyboard_only": True},
        "interaction": {"undo_redo": True, "consistency": True},
        "display": {"contrast_compliance": 0.92},
        "input_device": {"ergonomic_compliance": 0.83},
    }
    recommendations = [
        "Lower time-on-task for new users with guided hints.",
        "Expand touch-target testing for kiosk mode.",
        "Maintain monthly accessibility regression checks.",
    ]
    return {"case": "OmniChannel Health Portal", "sections": sections, "recommendations": recommendations}


if __name__ == "__main__":
    print(json.dumps(build_report(), indent=2))
