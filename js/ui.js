// Jump-to buttons. Plain JS, no third parties. (Map zoom lives in osm-map.js.)
(() => {
  const box = document.getElementById("jump");
  addEventListener("scroll", () => { box.classList.toggle("on", scrollY > 400); }, { passive: true });
  document.getElementById("j-top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("j-bot").onclick = () => scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
})();
