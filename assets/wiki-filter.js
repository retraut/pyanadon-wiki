document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("wiki-filter");
  const catalog = document.getElementById("wiki-catalog");
  if (!input || !catalog) return;
  const cards = Array.from(catalog.querySelectorAll(".wiki-catalog-card"));

  input.addEventListener("input", function () {
    const needle = input.value.trim().toLowerCase();
    for (const card of cards) {
      const name = card.dataset.name || "";
      const id = card.dataset.id || "";
      const ok = needle === "" || name.includes(needle) || id.includes(needle);
      card.style.display = ok ? "" : "none";
    }
  });
});
