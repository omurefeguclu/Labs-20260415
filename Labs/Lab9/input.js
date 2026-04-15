function assess(errorRate, discomfort, timeSec) {
  const usability = Math.max(0, 100 - errorRate * 2 - discomfort * 5 - (timeSec / 2));
  const compliant = errorRate <= 5 && discomfort <= 4;
  return { usability: Math.round(usability * 10) / 10, compliant };
}

document.getElementById("deviceForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("type").value;
  const error = Number(document.getElementById("error").value);
  const discomfort = Number(document.getElementById("discomfort").value);
  const time = Number(document.getElementById("time").value);
  const res = assess(error, discomfort, time);
  document.getElementById("report").textContent = JSON.stringify({ type, error, discomfort, time, ...res }, null, 2);
});
