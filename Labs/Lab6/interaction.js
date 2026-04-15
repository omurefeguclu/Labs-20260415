const list = document.getElementById("cards");
const help = document.getElementById("help");
const undoStack = [];
const redoStack = [];
let dragged = null;

function snapshot() {
  return [...list.children].map((li) => li.textContent);
}
function restore(items) {
  list.innerHTML = "";
  items.forEach((text) => {
    const li = document.createElement("li");
    li.draggable = true;
    li.textContent = text;
    list.appendChild(li);
  });
}

list.addEventListener("dragstart", (e) => {
  if (e.target.tagName === "LI") dragged = e.target;
});
list.addEventListener("dragover", (e) => e.preventDefault());
list.addEventListener("drop", (e) => {
  if (e.target.tagName !== "LI" || !dragged || e.target === dragged) return;
  undoStack.push(snapshot());
  redoStack.length = 0;
  e.target.before(dragged);
  help.textContent = "Card reordered.";
});

document.getElementById("undoBtn").addEventListener("click", () => {
  if (!undoStack.length) return;
  redoStack.push(snapshot());
  restore(undoStack.pop());
  help.textContent = "Undo applied.";
});

document.getElementById("redoBtn").addEventListener("click", () => {
  if (!redoStack.length) return;
  undoStack.push(snapshot());
  restore(redoStack.pop());
  help.textContent = "Redo applied.";
});

let startX = 0;
const zone = document.getElementById("gestureZone");
zone.addEventListener("pointerdown", (e) => { startX = e.clientX; });
zone.addEventListener("pointerup", (e) => {
  const dx = e.clientX - startX;
  if (dx > 50) help.textContent = "Gesture: swipe right";
  else if (dx < -50) help.textContent = "Gesture: swipe left";
  else help.textContent = "Gesture: tap";
});
