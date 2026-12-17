// OpenStreetMap base map (Leaflet, hosted here in vendor/leaflet).
// Tiles: © OpenStreetMap contributors (ODbL). Pins are the events with coordinates.
(() => {
  if (!window.L || !document.getElementById("map")) return;
  const map = L.map("map", { scrollWheelZoom: false, worldCopyJump: true }).setView([48.5, 32.0], 5);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 10,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>-bijdragers · landsgrenzen <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>',
  }).addTo(map);
  // Landsgrenzen uit Natural Earth (publiek domein), als schematische laag boven de basiskaart.
  if (window.NE_COUNTRIES) {
    L.geoJSON(window.NE_COUNTRIES, {
      interactive: false,
      style: { color: "#2c3e50", weight: 1, fillOpacity: 0, opacity: 0.8 },
    }).addTo(map);
  }
  const group = L.layerGroup().addTo(map);
  window.osmDraw = () => {
    group.clearLayers();
    const A = window.mapApi;
    Object.entries(A.places()).forEach(([nl, p]) => {
      const e0 = p.items[p.items.length - 1];
      const label = A.lang() === "nl" ? e0.place_nl : e0.place_en;
      const on = A.selected() === nl;
      L.circleMarker([p.lat, p.lon], { radius: on ? 10 : 7, color: "#fff", weight: 2, fillColor: "#c0392b", fillOpacity: 0.9 })
        .bindTooltip(label + (p.items.length > 1 ? ` (${p.items.length})` : ""))
        .on("click", () => A.showPlace(nl))
        .addTo(group);
    });
  };
  document.getElementById("z-in").onclick = () => map.zoomIn();
  document.getElementById("z-out").onclick = () => map.zoomOut();
  document.getElementById("z-reset").onclick = () => map.setView([48.5, 32.0], 5);
  window.osmDraw();
})();
