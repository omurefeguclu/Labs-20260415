function usabilityScore(success, timeSec, satisfaction) {
  const efficiency = Math.max(0, 1 - (timeSec / 120));
  const satNorm = (satisfaction - 1) / 6;
  return (0.4 * success + 0.3 * efficiency + 0.3 * satNorm) * 100;
}

document.getElementById("evalForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const success = Number(document.getElementById("success").value);
  const time = Number(document.getElementById("time").value);
  const sat = Number(document.getElementById("sat").value);
  const score = usabilityScore(success, time, sat);
  document.getElementById("out").textContent = JSON.stringify({success, time, sat, score: Math.round(score * 10) / 10}, null, 2);
});
