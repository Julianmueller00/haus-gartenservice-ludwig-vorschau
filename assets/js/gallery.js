// Automatische Galerie (Website V2).
// Holt die Bildliste von galerie.php und baut die Galerie-Kacheln selbst.
// Neue Fotos im Ordner assets/img/galerie/ erscheinen damit automatisch –
// ohne dass am Code etwas geändert werden muss.
document.addEventListener("includes:loaded", initGallery);
if (document.readyState !== "loading") initGallery();

let galleryStarted = false;
function initGallery() {
  const grid = document.querySelector("[data-gallery]");
  if (!grid || galleryStarted) return;
  galleryStarted = true;

  // Zuerst die dynamische Liste (galerie.php, auf dem echten Server).
  // Wenn kein PHP vorhanden ist (GitHub-Pages-Vorschau, lokaler Test),
  // auf die statische galerie.json ausweichen.
  loadList("galerie.php")
    .catch(() => loadList("galerie.json"))
    .then(items => renderGallery(grid, items))
    .catch(() => {
      // Nichts erreichbar – der <noscript>-Hinweis bzw. leere Container bleibt stehen.
    });
}

function loadList(url) {
  return fetch(url, { headers: { "Accept": "application/json" } })
    .then(r => (r.ok ? r.text() : Promise.reject(r.status)))
    .then(txt => {
      const data = JSON.parse(txt); // wirft, wenn z. B. PHP-Quelltext zurückkam
      if (!Array.isArray(data)) throw new Error("kein Array");
      return data;
    });
}

function escHtml(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function renderGallery(grid, items) {
  if (!Array.isArray(items) || !items.length) return;

  grid.innerHTML = items.map(it => {
    const dim = (it.w && it.h) ? ` width="${it.w}" height="${it.h}"` : "";
    const cap = escHtml(it.caption || "");
    return `<figure>
        <button type="button" data-lightbox data-full="${escHtml(it.full)}"><img src="${escHtml(it.thumb)}" alt="${cap}"${dim} loading="lazy"></button>
        ${cap ? `<figcaption>${cap}</figcaption>` : ""}
      </figure>`;
  }).join("");

  // Lightbox über die frisch eingefügten Kacheln neu verdrahten.
  if (typeof window.initLightbox === "function") window.initLightbox();
}
