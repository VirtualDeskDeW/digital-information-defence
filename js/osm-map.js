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
    if (window.osmDrawFront) window.osmDrawFront();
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
  // Frontmarkeringen: alleen gebeurtenissen met kind "front" en coördinaten uit js/data.js.
  // Geen frontlijn of bezet gebied: elke markering is een plaats met datum, bron en statuslabel.
  // Geschat op basis van nieuws; geen data van DeepStateMap of LiveUAMap.
  const STATUS = {
    "one-side-estimate": { nl: "één partij", en: "one side" },
    "isw-only": { nl: "ISW", en: "ISW" },
    "multi": { nl: "meerdere bronnen", en: "multiple sources" },
  };
  const frontGroup = L.layerGroup().addTo(map);
  const drawFront = () => {
    frontGroup.clearLayers();
    const en = A_lang() === "en";
    // Alleen de kalendermaand van vandaag: na de maand verdwijnen de markeringen van die maand.
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    (window.EVENTS || []).filter((e) => e.kind === "front" && e.lat != null && e.lon != null && e.date.startsWith(ym)).forEach((e) => {
      const st = STATUS[e.status] || { nl: e.status, en: e.status };
      const text = en ? e.en : e.nl;
      const status = en ? st.en : st.nl;
      const date = e.date;
      const html = `<div class="fp"><strong>${date}</strong> · ${status}<br>${text}<br>` +
        `<a href="${e.src}" target="_blank" rel="noopener">${e.srcName}</a></div>`;
      L.circleMarker([e.lat, e.lon], { radius: 6, color: "#fff", weight: 2, fillColor: "#e67e22", fillOpacity: 0.9 })
        .bindPopup(html)
        .bindTooltip(`${date} · ${en ? "front (estimated from news)" : "front (geschat op basis van nieuws)"}`)
        .addTo(frontGroup);
    });
    const d = document.querySelector(".front-legend");
    if (d) d.innerHTML = en
      ? "<span class='dot'></span> Front markers: estimated from news"
      : "<span class='dot'></span> Frontmarkeringen: geschat op basis van nieuws";
  };
  window.osmDrawFront = drawFront;
  drawFront();
  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = () => {
    const d = L.DomUtil.create("div", "front-legend");
    d.innerHTML = "<span class='dot'></span> Frontmarkeringen: geschat op basis van nieuws";
    return d;
  };
  legend.addTo(map);
  function A_lang() { return window.mapApi ? window.mapApi.lang() : "nl"; }
  document.getElementById("z-in").onclick = () => map.zoomIn();
  document.getElementById("z-out").onclick = () => map.zoomOut();
  document.getElementById("z-reset").onclick = () => map.setView([48.5, 32.0], 5);
  window.osmDraw();
})();
