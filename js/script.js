const html = document.documentElement;
const knop = document.getElementById("modus-knop");

function zetModus(donker) {
    html.classList.toggle("dark", donker);
    if (knop) {
        knop.textContent = donker ? "light mode" : "dark mode";
    }
}

const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}

if (document.getElementById("kaart") && typeof L !== "undefined") {
    const kaart = L.map("kaart").setView([51.23009, 4.41616], 16);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
    }).addTo(kaart);

    // mijn eigen icoon
    const logo = L.icon({
        iconUrl: "assets/images/fav.webp",
        iconSize: [48, 48],
        iconAnchor: [24, 24],
        popupAnchor: [0, -26]
    });

    L.marker([51.23009, 4.41616], { icon: logo, alt: "AP Hogeschool", title: "AP Hogeschool" })
        .addTo(kaart)
        .bindPopup("AP Hogeschool, Ellermanstraat 33");
}

const jaar = document.getElementById("jaar");

if (jaar) {
    jaar.textContent = new Date().getFullYear();
}