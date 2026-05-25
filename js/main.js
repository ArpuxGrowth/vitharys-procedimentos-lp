const reveals = document.querySelectorAll(".reveal");
const ro = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        ro.unobserve(e.target);
      }
    });
  },
  { threshold: 0.06 },
);
reveals.forEach((el) => ro.observe(el));

const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const allCards = document.querySelectorAll(".proc-card");
const allGroups = document.querySelectorAll(".cat-group");
const countEl = document.getElementById("countVisible");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function updateDisplay() {
  const query = searchInput.value.toLowerCase().trim();
  let visible = 0;
  allCards.forEach((card) => {
    const cat = card.dataset.cat;
    const name = (card.dataset.name || "").toLowerCase();
    const text = (
      card.querySelector(".proc-name")?.textContent || ""
    ).toLowerCase();
    const desc = (
      card.querySelector(".proc-desc")?.textContent || ""
    ).toLowerCase();
    const matchCat = activeFilter === "all" || cat === activeFilter;
    const matchSearch =
      !query ||
      name.includes(query) ||
      text.includes(query) ||
      desc.includes(query);
    if (matchCat && matchSearch) {
      card.removeAttribute("data-hidden");
      visible++;
    } else card.setAttribute("data-hidden", "true");
  });
  allGroups.forEach((group) => {
    const groupCat = group.dataset.cat;
    const catMatch = activeFilter === "all" || groupCat === activeFilter;
    const hasVisible =
      catMatch &&
      Array.from(group.querySelectorAll(".proc-card:not([data-hidden])"))
        .length > 0;
    group.toggleAttribute("data-hidden", !hasVisible);
    if (!hasVisible) group.setAttribute("data-hidden", "true");
  });
  countEl.textContent = visible;
  emptyState.classList.toggle("visible", visible === 0);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.cat;
    updateDisplay();
  });
});
searchInput.addEventListener("input", updateDisplay);

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ── Inject icons per card based on category + name ──
const icons = {
  consultas: `<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  estetica: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
  exames: `<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  procedimentos: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  regenerativa: `<svg viewBox="0 0 24 24"><path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"/></svg>`,
  bemestar: `<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  genetica: `<svg viewBox="0 0 24 24"><path d="M2 2l4 4m0 0c3 3 4 7 3 10m1-10c3 3 7 4 10 3M6 6c-1 3 0 7 3 10m0 0l4 4M9 16c3-1 7 0 10 3"/></svg>`,
  capilar: `<svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 1 5 5c0 5-5 11-5 11S7 12 7 7a5 5 0 0 1 5-5z"/><circle cx="12" cy="7" r="2"/></svg>`,
  cirurgia: `<svg viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
};

// override icons for specific procedures by keyword
const keywordIcons = {
  "cardiolog|coração|cardíac|eletrocardiograma|holter|ecodoppler": `<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  "sangue|laborat|exame|biópsia|histolog": `<svg viewBox="0 0 24 24"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/><path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/><path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/><line x1="7" y1="10" x2="17" y2="14"/></svg>`,
  "ultrassonograf|doppler|imagem|termograf": `<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  "nutrici|nutrol|alimenta|dieta": `<svg viewBox="0 0 24 24"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/></svg>`,
  "fisioter|reabilit|ortoped|articulação": `<svg viewBox="0 0 24 24"><path d="M18 3a3 3 0 0 0-3 3l-7 3.5a3 3 0 1 0 0 1l7 3.5a3 3 0 1 0 .7-1.3L9 9.7a3 3 0 0 0 0-1.4l6.7-3.4A3 3 0 1 0 18 3z"/></svg>`,
  "ginecolog|obstétr|feminino|útero|fetal|bebê": `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="M12 13v9m-4-4h8"/></svg>`,
  "psicolog|mental|terapia sexual": `<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
  "botox|toxina|preenchimento|fios|microagulh|lifting": `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
  "led|laser|luz|fototerapia": `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  "massagem|relaxante|drenagem": `<svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  "yoga|meditação|mindfulness": `<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="M5 22v-5l2-3 5 2 5-2 2 3v5"/><path d="M9 10l-3 2m9-2l3 2"/></svg>`,
  "genétic|dna|microbioma|testfy": `<svg viewBox="0 0 24 24"><path d="M2 2l4 4m0 0c3 3 4 7 3 10m1-10c3 3 7 4 10 3M6 6c-1 3 0 7 3 10m0 0l4 4M9 16c3-1 7 0 10 3"/></svg>`,
  "hormônio|dutch|endócrin|tireoide": `<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>`,
  "sono|polissonograf|holter": `<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  "ozônio|hiperbáric|oxigen": `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>`,
  "capilar|cabelo|alopecia|queda": `<svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 1 5 5c0 5-5 11-5 11S7 12 7 7a5 5 0 0 1 5-5z"/><circle cx="12" cy="7" r="2"/></svg>`,
  "cirurgi|lipo|gordura|reconstru": `<svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  "soroterapi|vitamina|intravenoso|EV": `<svg viewBox="0 0 24 24"><path d="M8 2v4m8-4v4M3 10h18M5 8h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"/></svg>`,
  "ondas.*choque|radiofreq|viscoss|prolot": `<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  "bioimped|calorim|dinamo|composição corporal": `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M8 12h8M12 8v8"/></svg>`,
  "exossom|regenerat|pRP|hybrid": `<svg viewBox="0 0 24 24"><path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"/></svg>`,
};

document.querySelectorAll(".proc-card-icon").forEach((iconEl) => {
  const card = iconEl.closest(".proc-card");
  const cat = card?.dataset.cat || "consultas";
  const name = (card?.dataset.name || "").toLowerCase();

  let svgStr = icons[cat] || icons.consultas;

  for (const [pattern, svg] of Object.entries(keywordIcons)) {
    if (new RegExp(pattern, "i").test(name)) {
      svgStr = svg;
      break;
    }
  }

  iconEl.innerHTML = svgStr;
});
