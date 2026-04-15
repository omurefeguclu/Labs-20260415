function evaluateDisplay(contrast, fontSize, glare) {
  const readability = (contrast >= 4.5 ? 40 : 20) + (fontSize >= 16 ? 35 : 20) + (glare <= 3 ? 25 : 10);
  const compliant = contrast >= 4.5 && fontSize >= 12 && glare <= 5;
  return { readability, compliant, recommendation: compliant ? "Compliant" : "Increase contrast or reduce glare" };
}

document.getElementById("displayForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const contrast = Number(document.getElementById("contrast").value);
  const font = Number(document.getElementById("font").value);
  const glare = Number(document.getElementById("glare").value);
  const result = evaluateDisplay(contrast, font, glare);
  document.getElementById("result").textContent = JSON.stringify({ contrast, font, glare, ...result }, null, 2);
});
