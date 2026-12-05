// Einfache, barrierearme Galerie-Lightbox (keine Library).
document.addEventListener("includes:loaded", initLightbox);
if (document.readyState !== "loading") initLightbox();
// Für die Auto-Galerie (V2): erneut aufrufbar, sobald Kacheln nachgeladen wurden.
window.initLightbox = initLightbox;

let lbReady = false;
function initLightbox() {
  if (lbReady) return;
  const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (!triggers.length) return;
  lbReady = true;

  const items = triggers.map(t => ({ src: t.dataset.full || t.querySelector("img")?.src, alt: t.querySelector("img")?.alt || "" }));
  let idx = 0;

  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Bildansicht");
  lb.innerHTML = `
    <button class="lb-close" aria-label="Schließen">&times;</button>
    <button class="lb-nav lb-prev" aria-label="Vorheriges Bild">&#8249;</button>
    <img alt="">
    <button class="lb-nav lb-next" aria-label="Nächstes Bild">&#8250;</button>`;
  document.body.appendChild(lb);

  const imgEl = lb.querySelector("img");
  const show = (i) => { idx = (i + items.length) % items.length; imgEl.src = items[idx].src; imgEl.alt = items[idx].alt; };
  const open = (i) => { show(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); };
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };

  triggers.forEach((t, i) => t.addEventListener("click", () => open(i)));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
}
