// Vorher/Nachher-Schieberegler. Mehrere Beispiele über Tabs umschaltbar.
document.addEventListener("includes:loaded", initCompare);
if (document.readyState !== "loading") initCompare();

let compareReady = false;
function initCompare() {
  if (compareReady) return;
  const box = document.querySelector("[data-compare]");
  if (!box) return;
  compareReady = true;

  const range = box.querySelector("input[type=range]");
  const afterImg = box.querySelector(".after-pane");
  const beforeImg = box.querySelector(".before-pane");
  const setPos = (v) => box.style.setProperty("--pos", v + "%");

  if (range) {
    range.addEventListener("input", () => setPos(range.value));
    setPos(range.value || 50);
  }

  // Tabs: Datensatz wechseln
  const tabs = document.querySelectorAll(".compare-tab");
  const sets = window.__compareSets || {};
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const key = tab.dataset.set;
      const data = sets[key];
      if (data && beforeImg && afterImg) {
        beforeImg.src = data.before; beforeImg.alt = data.beforeAlt || "Vorher";
        afterImg.src = data.after;  afterImg.alt = data.afterAlt || "Nachher";
        if (range) { range.value = 50; setPos(50); }
      }
    });
  });
}
