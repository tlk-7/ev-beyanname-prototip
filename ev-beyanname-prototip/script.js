

function setActiveStep(step) {
  const s1 = document.getElementById("s1");
  const s2 = document.getElementById("s2");
  const s3 = document.getElementById("s3");
  const map = {1: s1, 2: s2, 3: s3};
  [s1, s2, s3].forEach((el, idx) => {
    if (!el) return;
    const n = idx + 1;
    if (n === step) { el.classList.add("active"); el.classList.remove("inactive"); }
    else { el.classList.add("inactive"); el.classList.remove("active"); }
  });
}
}


let mukellefCounter = 0;
let currentStep = 1;

function createInputRow(labelText, name, type="text") {
  const row = document.createElement("div");
  row.className = "row";
  const label = document.createElement("div");
  label.className = "label";
  label.textContent = labelText;
  const input = document.createElement("div");
  input.className = "input";
  const el = (type === "textarea") ? document.createElement("textarea") : document.createElement("input");
  if (type !== "textarea") el.type = type;
  el.name = name;
  el.placeholder = labelText;
  input.appendChild(el);
  row.appendChild(label);
  row.appendChild(input);
  return row;
}

function buildMukellefCard(index) {
  const card = document.createElement("div");
  card.className = "mukellef-card";
  const title = document.createElement("div");
  title.className = "title";
  title.innerHTML = `<span>Mükellef #${index}</span><span class="badge">Mirasçı</span>`;
  card.appendChild(title);
  const grid = document.createElement("div");
  grid.className = "grid";
  grid.appendChild(createInputRow("ADI SOYADI", `mukellef[${index}][adsoyad]`));
  grid.appendChild(createInputRow("T.C. KİMLİK NO", `mukellef[${index}][tc]`));
  grid.appendChild(createInputRow("DOĞUM TARİHİ", `mukellef[${index}][dogum]`));
  grid.appendChild(createInputRow("ADRESİ", `mukellef[${index}][adres]`, "textarea"));
  grid.appendChild(createInputRow("TELEFON NO", `mukellef[${index}][tel]`));
  grid.appendChild(createInputRow("AKRABALIK DERECESİ", `mukellef[${index}][akraba]`));
  card.appendChild(grid);
  return card;
}





function ensureBottomAddButton() {
  const container = document.getElementById("mukellef-section");
  let existing = document.getElementById("btn-add-bottom-wrap");
  if (existing) existing.remove();

  const wrap = document.createElement("div");
  wrap.className = "section-actions";
  wrap.id = "btn-add-bottom-wrap";

  const label = document.createElement("div");
  label.className = "note";
  label.textContent = "Mükellef Ekle";
  wrap.appendChild(label);

  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "+";
  btn.setAttribute("aria-label", "Mükellef Ekle");
  btn.addEventListener("click", () => addMukellef(true));
  wrap.appendChild(btn);

  container.appendChild(wrap);
}
function showStep(step) {
  const slides = document.getElementById("slides");
  const total = slides.children.length;
  currentStep = Math.min(Math.max(step, 1), total);
  const offset = (currentStep - 1) * -100;
  slides.style.transform = `translateX(${offset}%)`;
  // Buttons
  document.getElementById("btn-prev").addEventListener("click", () => {
  showStep(currentStep - 1);
});
  document.getElementById("btn-next").addEventListener("click", () => {
  showStep(currentStep + 1);
});
  // Indicator (highlight only)
  setActiveStep(currentStep);
  document.getElementById("step2").classList.toggle("active", currentStep === 2);
}

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-add-first").addEventListener("click", () => {
    addMukellef();
    setTimeout(() => {
      document.getElementById("mukellef-list").lastElementChild.scrollIntoView({behavior: "smooth"});
    }, 50);
  });
  document.getElementById("btn-prev").addEventListener("click", () => {
  showStep(currentStep - 1);
});
  document.getElementById("btn-next").addEventListener("click", () => {
  showStep(currentStep + 1);
});
  showStep(1);
});

// Global click delegation for any current/future "+" (Mükellef Ekle) buttons
document.addEventListener("click", function(e) {
  const trg = e.target.closest('[data-role="add-muk"]');
  if (trg) {
    e.preventDefault();
    addMukellef(true);
  }
});

window.addEventListener("load", () => {
  const prev = document.getElementById("btn-prev");
  const next = document.getElementById("btn-next");
  if (prev) prev.onclick = (e)=>{ e.preventDefault(); showStep(currentStep - 1); };
  if (next) next.onclick = (e)=>{ e.preventDefault(); showStep(currentStep + 1); };
});
