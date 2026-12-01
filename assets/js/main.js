// JS aktiv -> progressive Enhancements (Reveal). Ohne JS bleibt alles sichtbar.
document.documentElement.classList.add("js");

document.addEventListener("includes:loaded", () => {

  // ===== Footer-Jahr =====
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ===== Aktiver Menüpunkt =====
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = (a.getAttribute("href") || "").split("#")[0];
    if (href === page) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
  });

  // ===== Mobile-Navigation =====
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Menü öffnen");
      }
    });
  }

  // ===== Öffnungszeiten-Status =====
  // Mo–Fr 08–18 · Sa 08–14 · So geschlossen (sonst über WhatsApp)
  const dot = document.getElementById("openDot");
  const txt = document.getElementById("openText");
  if (dot && txt) {
    const now = new Date();
    const day = now.getDay();            // 0 = So
    const m = now.getHours() * 60 + now.getMinutes();
    let open = false;
    if (day >= 1 && day <= 5) open = m >= 480 && m < 1080;   // 08:00–18:00
    else if (day === 6)       open = m >= 480 && m < 840;    // 08:00–14:00
    if (open) {
      txt.textContent = "Jetzt geöffnet";
    } else {
      dot.style.background = "#d08a1a";
      dot.style.boxShadow = "0 0 0 5px rgba(208,138,26,.16)";
      txt.textContent = "Gerade geschlossen – schreib uns per WhatsApp";
    }
  }

  // ===== Formular-Status (?status=error) =====
  const statusBox = document.getElementById("formStatus");
  if (statusBox) {
    const s = new URLSearchParams(location.search).get("status");
    if (s === "error") {
      statusBox.innerHTML = `<div class="form-status error">Das Senden hat nicht geklappt. Bitte prüfe deine Eingaben – oder ruf uns einfach kurz an.</div>`;
      statusBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // ===== Leistung aus ?betreff=... im Kontaktformular vorbelegen =====
  const topic = new URLSearchParams(location.search).get("betreff");
  const topicSel = document.getElementById("anliegen");
  const formCard = document.querySelector(".form-card");
  if (topic && topicSel) {
    const opt = Array.from(topicSel.options).find(o => o.value === topic);
    if (opt) topicSel.value = topic;
    if (formCard) {
      formCard.classList.add("flash");
      setTimeout(() => formCard.classList.remove("flash"), 900);
    }
  }

  // ===== Scroll-Reveal =====
  const rev = document.querySelectorAll(".reveal");
  if (rev.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    rev.forEach(el => io.observe(el));
  } else {
    rev.forEach(el => el.classList.add("is-visible"));
  }
});
