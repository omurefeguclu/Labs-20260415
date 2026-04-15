const form = document.getElementById("loginForm");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = form.username.value.trim();
  const password = form.password.value;

  if (username.length < 3) {
    feedback.className = "err";
    feedback.textContent = "Username must be at least 3 characters.";
    form.username.focus();
    return;
  }
  if (password.length < 8) {
    feedback.className = "err";
    feedback.textContent = "Password must be at least 8 characters.";
    form.password.focus();
    return;
  }

  const start = performance.now();
  setTimeout(() => {
    feedback.className = "ok";
    feedback.textContent = `Welcome, ${username}. Login validated in ${Math.round(performance.now() - start)} ms.`;
  }, 200);
});
