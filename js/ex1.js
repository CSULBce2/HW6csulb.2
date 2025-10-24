const HOUSES = new Map(Object.entries({
  BA: { name: "Baratheon", members: ["Robert","Stannis","Renly"] },
  TA: { name: "Targaryen", members: ["Aerys","Daenerys","Viserys"] },
  ST: { name: "Stark",     members: ["Eddard","Catelyn","Robb","Sansa","Arya","Bran"] },
  LA: { name: "Lannister", members: ["Tywin","Cersei","Jaime","Tyrion"] }
}));

(function init() {
  const sel = document.getElementById("houseSel");
  const ul  = document.getElementById("roster");
  [...HOUSES.keys()].forEach(code => {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = `${code} — ${HOUSES.get(code).name}`;
    sel.appendChild(opt);
  });
  const draw = (list) => {
    ul.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (const name of list) {
      const li = document.createElement("li");
      li.textContent = name;
      frag.appendChild(li);
    }
    ul.appendChild(frag);
  };
  draw([]);
  sel.addEventListener("change", e => {
    const meta = HOUSES.get(e.target.value);
    draw(meta ? meta.members : []);
  });
})();
