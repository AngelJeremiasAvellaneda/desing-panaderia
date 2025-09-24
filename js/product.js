// FILTROS DE PRODUCTOS (robusto y con animaciones suaves)

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = Array.from(document.querySelectorAll(".filtro-btn"));
  const products = Array.from(document.querySelectorAll(".producto-item"));

  if (!filterButtons.length || !products.length) return; // nada que hacer

  // helper: normaliza category strings
  const normalize = (s) => (s || "").toString().trim().toLowerCase();

  // Show product with animation
  function showProduct(el) {
    // restore display (Bootstrap grid classes will layout)
    el.style.removeProperty("display");

    // if browser supports WAAPI -> animate, else no-op
    if (el.animate) {
      el.animate(
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 260, easing: "cubic-bezier(.2,.9,.3,1)", fill: "forwards" }
      );
    } else {
      el.style.opacity = 1;
      el.style.transform = "none";
    }
  }

  // Hide product with animation then set display:none
  function hideProduct(el) {
    if (el.animate) {
      const anim = el.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(12px)" },
        ],
        { duration: 200, easing: "cubic-bezier(.2,.0,.05,1)", fill: "forwards" }
      );
      anim.onfinish = () => {
        el.style.display = "none";
      };
    } else {
      el.style.display = "none";
    }
  }

  // Apply a filter string (e.g. "all", "pan", "pastel")
  function applyFilter(filter) {
    const f = normalize(filter);

    products.forEach((prod) => {
      const catAttr = prod.dataset.category || "";
      // support multiple categories separated by comma or space
      const cats = catAttr
        .split(/[,\s]+/)
        .map((c) => normalize(c))
        .filter(Boolean);

      const matches = f === "all" || cats.includes(f);

      if (matches) {
        // if currently hidden -> show
        if (getComputedStyle(prod).display === "none") {
          showProduct(prod);
        }
      } else {
        // if currently visible -> hide
        if (getComputedStyle(prod).display !== "none") {
          hideProduct(prod);
        }
      }
    });
  }

  // Wire up buttons (click + keyboard)
  filterButtons.forEach((btn) => {
    // keyboard accessibility: Enter / Space activate
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });

    btn.addEventListener("click", () => {
      // toggle active class
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter || "all";
      applyFilter(filter);

      // on small screens we may want to collapse a floating filter bar,
      // but we leave behavior to CSS/your UI (optional).
    });
  });

  // initial state: apply the active button's filter or "all"
  const initiallyActive = filterButtons.find((b) => b.classList.contains("active"));
  const startFilter = initiallyActive ? initiallyActive.dataset.filter : "all";
  // Ensure all items are visible first, then apply filter (so animations work)
  products.forEach((p) => p.style.removeProperty("display"));
  applyFilter(startFilter);
});
