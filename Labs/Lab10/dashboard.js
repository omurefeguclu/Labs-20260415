const output = document.getElementById("output");
const sample = {
  usability: { score: 82.4, target: 80 },
  accessibility: { wcag_aa: true },
  display: { compliant: true },
  input_devices: { compliant_ratio: 0.78 },
};

document.getElementById("runBtn").addEventListener("click", () => {
  const recommendations = [];
  if (sample.usability.score < sample.usability.target) recommendations.push("Improve checkout guidance.");
  if (!sample.accessibility.wcag_aa) recommendations.push("Address WCAG AA gaps.");
  if (!sample.display.compliant) recommendations.push("Tune display contrast and glare.");
  if (sample.input_devices.compliant_ratio < 0.8) recommendations.push("Reassess device ergonomics.");

  output.textContent = JSON.stringify({ ...sample, recommendations }, null, 2);
});
