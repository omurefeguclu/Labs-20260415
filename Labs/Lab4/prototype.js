const msg = document.getElementById("msg");
const form = document.getElementById("checkoutForm");
const variantButtons = document.querySelectorAll("[data-variant]");
let variant = "A";

variantButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    variant = btn.dataset.variant;
    document.body.classList.toggle("variant-b", variant === "B");
    msg.textContent = `Testing ${variant}`;
    localStorage.setItem("lab4_variant", variant);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const started = performance.now();
  if (!form.checkValidity()) {
    msg.textContent = "Please complete missing fields.";
    return;
  }
  msg.textContent = `Order completed (${variant}) in ${Math.round(performance.now() - started)} ms.`;
});
