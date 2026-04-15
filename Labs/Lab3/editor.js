const editor = document.getElementById("editor");
const statusEl = document.getElementById("status");
const fontSize = document.getElementById("fontSize");
let keyCount = 0;
let sessionStart = Date.now();

fontSize.addEventListener("input", () => {
  editor.style.fontSize = `${fontSize.value}px`;
  statusEl.textContent = `Font size: ${fontSize.value}px`;
});

document.querySelectorAll("button[data-theme]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("high", btn.dataset.theme === "high");
    statusEl.textContent = `${btn.textContent} mode active`;
  });
});

editor.addEventListener("keydown", () => {
  keyCount += 1;
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    localStorage.setItem("lab3_text", editor.value);
    statusEl.textContent = "Saved locally.";
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
    e.preventDefault();
    statusEl.textContent = "Break reminder: stretch wrists and shoulders for 30 seconds.";
  }
});

setInterval(() => {
  const elapsedMin = (Date.now() - sessionStart) / 60000;
  if (elapsedMin >= 20) {
    statusEl.textContent = "Ergonomic reminder: look away from screen and relax your hands.";
    sessionStart = Date.now();
  }
}, 5000);

window.addEventListener("beforeunload", () => {
  const log = {
    timestamp: new Date().toISOString(),
    keysPressed: keyCount,
    chars: editor.value.length,
    fontSize: Number(fontSize.value),
    highContrast: document.body.classList.contains("high"),
  };
  navigator.sendBeacon("interaction_log.json", JSON.stringify(log));
});
