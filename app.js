// "Pronađi se": highlight one swimmer across every lane and table.
(() => {
  const KEY = "pks-bozicne-igre-2026:me";
  const chips = document.querySelectorAll(".chip");
  const marked = document.querySelectorAll("[data-swimmer]:not(.chip)");

  function select(id) {
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.swimmer === id)));
    marked.forEach((el) => el.classList.toggle("is-me", el.dataset.swimmer === id));
    try {
      id ? localStorage.setItem(KEY, id) : localStorage.removeItem(KEY);
    } catch (e) {}
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const id = chip.getAttribute("aria-pressed") === "true" ? null : chip.dataset.swimmer;
      select(id);
      if (id) {
        const lane = document.querySelector(`.lane[data-swimmer="${id}"]`);
        const r = lane.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) lane.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    })
  );

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved && document.querySelector(`.chip[data-swimmer="${saved}"]`)) select(saved);

  // Group nav: mark the section in view, show the bar's background once it sticks.
  const nav = document.querySelector(".groups");
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id)));
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach((s) => s && io.observe(s));

  const row = document.querySelector(".nav-row");
  const sentinel = document.createElement("div");
  row.before(sentinel);
  new IntersectionObserver(([e]) => {
    nav.classList.toggle("stuck", !e.isIntersecting);
    row.classList.toggle("stuck", !e.isIntersecting);
  }).observe(sentinel);
})();
