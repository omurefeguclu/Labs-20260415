"""Lab 9 input-device compliance and recommendation engine."""
from dataclasses import dataclass


@dataclass
class DeviceResult:
    device: str
    error_rate: float
    discomfort: int
    time_sec: float


def evaluate(r: DeviceResult) -> dict:
    compliant = r.error_rate <= 5 and r.discomfort <= 4
    usability = max(0, 100 - r.error_rate * 2 - r.discomfort * 5 - r.time_sec / 2)
    recommendation = "Compliant" if compliant else "Adjust sensitivity and posture support"
    return {"device": r.device, "usability": round(usability, 2), "compliant": compliant, "recommendation": recommendation}


if __name__ == "__main__":
    sample = DeviceResult("Mouse", 4.0, 3, 32)
    print(evaluate(sample))
