const html = document.documentElement;
const knop = document.getElementById("modus-knop");

function zetModus(donker) {
  html.classList.toggle("dark", donker);
  if (knop) {
    knop.textContent = donker ? "light mode" : "dark mode";
  }
}

// begin met de bewaarde keuze, of met de keuze van het toestel
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

// wissel en bewaar de keuze als de bezoeker op de knop klikt
if (knop) {
  knop.addEventListener("click", () => {
    const donker = !html.classList.contains("dark");
    zetModus(donker);
    localStorage.setItem("modus", donker ? "donker" : "licht");
  });
}