const live = document.getElementById("live");
document.getElementById("contrastBtn").addEventListener("click",()=>{
  document.body.classList.toggle("high-contrast");
  live.textContent = "Contrast mode changed.";
});
document.getElementById("textBtn").addEventListener("click",()=>{
  const current = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--size"),10);
  document.documentElement.style.setProperty("--size", `${Math.min(current + 2, 24)}px`);
  live.textContent = "Text size increased.";
});
document.getElementById("a11yForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  live.textContent = "Form submitted successfully.";
});
