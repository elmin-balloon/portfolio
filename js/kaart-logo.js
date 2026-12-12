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