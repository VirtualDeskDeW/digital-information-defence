// Map zoom/pan and scroll buttons. Plain JS, no third parties.
(() => {
  const svg = document.getElementById("map");
  const W = window.MAP.w, H = window.MAP.h;
  let vb = [0, 0, W, H];
  const set = () => { vb[2] = Math.min(W, Math.max(W / 4, vb[2])); vb[3] = vb[2] * H / W;
    vb[0] = Math.min(W - vb[2], Math.max(0, vb[0])); vb[1] = Math.min(H - vb[3], Math.max(0, vb[1]));
    svg.dataset.vb = vb.map((n) => n.toFixed(1)).join(" "); svg.setAttribute("viewBox", svg.dataset.vb);
    svg.style.setProperty("--z", Math.sqrt(W / vb[2]).toFixed(2)); };
  const zoom = (f, cx = vb[0] + vb[2] / 2, cy = vb[1] + vb[3] / 2) => {
    const nw = Math.min(W, Math.max(W / 4, vb[2] / f)), k = nw / vb[2];
    vb = [cx - (cx - vb[0]) * k, cy - (cy - vb[1]) * k, nw, nw * H / W]; set(); };
  const pt = (e) => { const r = svg.getBoundingClientRect(); return [vb[0] + (e.clientX - r.left) / r.width * vb[2], vb[1] + (e.clientY - r.top) / r.height * vb[3]]; };
  document.getElementById("z-in").onclick = () => zoom(1.6);
  document.getElementById("z-out").onclick = () => zoom(1 / 1.6);
  document.getElementById("z-reset").onclick = () => { vb = [0, 0, W, H]; set(); };
  svg.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey && vb[2] === W && e.deltaY > 0) return; e.preventDefault(); zoom(e.deltaY < 0 ? 1.25 : 0.8, ...pt(e)); }, { passive: false });
  let drag = null, moved = false;
  svg.addEventListener("pointerdown", (e) => { if (vb[2] >= W) return; drag = [e.clientX, e.clientY, vb[0], vb[1]]; moved = false; });
  addEventListener("pointermove", (e) => { if (!drag) return; const r = svg.getBoundingClientRect();
    const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    vb[0] = drag[2] - dx / r.width * vb[2]; vb[1] = drag[3] - dy / r.height * vb[3]; set(); });
  addEventListener("pointerup", () => { drag = null; });
  svg.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); moved = false; } }, true);
  set();

  const box = document.getElementById("jump");
  addEventListener("scroll", () => { box.classList.toggle("on", scrollY > 400); }, { passive: true });
  document.getElementById("j-top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("j-bot").onclick = () => scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
})();
