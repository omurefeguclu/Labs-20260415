"""Simple A/B simulation harness for Lab 4."""
from random import uniform


def simulate(variant: str, sessions: int = 20) -> float:
    base = 45 if variant == "A" else 38
    samples = [base + uniform(-6, 6) for _ in range(sessions)]
    return round(sum(samples) / len(samples), 2)


if __name__ == "__main__":
    print({"A_avg_sec": simulate("A"), "B_avg_sec": simulate("B")})
