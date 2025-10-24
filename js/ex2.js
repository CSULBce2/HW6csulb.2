const A_COUNTRIES = [
  "Aland Islands","Albania","Algeria","American Samoa","Andorra","Angola",
  "Antarctica","Antigua and Barbuda","Argentina","Armenia","Aruba",
  "Ascension Island","Australia","Austria","Azerbaijan","Afghanistan"
];

const norm = s => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

(function init() {
  const input = document.getElementById("country");
  const panel = document.getElementById("suggestions");

  const render = (items) => {
    panel.innerHTML = "";
    items.forEach((name, i) => {
      const div = document.createElement("div");
      div.className = "suggest";
      div.role = "option";
      div.id = `opt-${i}`;
      div.textContent = name;
      div.tabIndex = i === 0 ? 0 : -1;
      div.addEventListener("click", () => {
        input.value = name;
        panel.innerHTML = "";
        input.setAttribute("aria-expanded", "false");
      });
      panel.appendChild(div);
    });
  };

  document.addEventListener("click", (e) => {
    if (!panel.contains(e.target) && e.target !== input) {
      panel.innerHTML = "";
      input.setAttribute("aria-expanded", "false");
    }
  });

  let t = null;
  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const q = input.value.trim();
      if (!q) { panel.innerHTML = ""; input.setAttribute("aria-expanded","false"); return; }
      const qn = norm(q);
      const results = A_COUNTRIES
        .filter(c => c[0].toUpperCase() === "A")
        .filter(c => norm(c).startsWith(qn));
      render(results);
      input.setAttribute("aria-expanded", results.length ? "true" : "false");
    }, 93);
  });
})();
