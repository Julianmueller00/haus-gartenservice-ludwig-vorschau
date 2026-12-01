// Ersetzt jedes <div data-include="partials/..."> durch den Dateiinhalt und
// feuert danach genau einmal das Event "includes:loaded".
// fetch() braucht einen Webserver (nicht file://) – siehe .claude/launch.json.
(async function () {
  const els = document.querySelectorAll("[data-include]");
  await Promise.all([...els].map(async (el) => {
    const file = el.getAttribute("data-include");
    try {
      const res = await fetch(file, { cache: "no-cache" });
      if (!res.ok) { el.outerHTML = `<!-- include failed: ${file} -->`; return; }
      el.outerHTML = await res.text();
    } catch (e) {
      el.outerHTML = `<!-- include error: ${file} -->`;
    }
  }));
  document.dispatchEvent(new Event("includes:loaded"));
})();
