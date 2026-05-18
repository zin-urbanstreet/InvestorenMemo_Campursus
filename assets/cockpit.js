/* Campus Elgg Cockpit - Scenario Switcher
   Statisches Cockpit, keine externen APIs. */

const SCENARIOS = {
  conservative: {
    label: "Konservativ (−10 %)",
    color: "alert",
    sollMietertrag: 1996920,
    noi: 1597536,
    fcf: 697536,
    yoc: 0.0355,
    coc: 0.0465,
    devSpread: -0.0145,
    exitValue: 42876096,
    projectIrr: 0.0317,
    equityIrr: 0.0433,
    moic: 1.53,
    dscr: 1.78,
  },
  base: {
    label: "Basis (Stand)",
    color: "",
    sollMietertrag: 2171880,
    noi: 1737504,
    fcf: 837504,
    yoc: 0.0386,
    coc: 0.0558,
    devSpread: -0.0114,
    exitValue: 46701199,
    projectIrr: 0.0404,
    equityIrr: 0.0647,
    moic: 1.87,
    dscr: 1.93,
  },
  optimistic: {
    label: "Optimistisch (+15 %)",
    color: "success",
    sollMietertrag: 2459580,
    noi: 1967664,
    fcf: 1067664,
    yoc: 0.0437,
    coc: 0.0712,
    devSpread: -0.0063,
    exitValue: 52888440,
    projectIrr: 0.0534,
    equityIrr: 0.0932,
    moic: 2.44,
    dscr: 2.19,
  }
};

function fmtCHF(v) {
  return "CHF " + v.toLocaleString("de-CH", { maximumFractionDigits: 0 });
}
function fmtMio(v) {
  return "CHF " + (v / 1e6).toLocaleString("de-CH", { maximumFractionDigits: 1 }) + " Mio.";
}
function fmtPct(v) {
  return (v * 100).toLocaleString("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %";
}
function fmtMult(v) {
  return v.toLocaleString("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "x";
}

function setActive(scenario) {
  const s = SCENARIOS[scenario];
  if (!s) return;

  // KPI tiles
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setVal("kpi-soll", fmtCHF(s.sollMietertrag));
  setVal("kpi-noi", fmtCHF(s.noi));
  setVal("kpi-fcf", fmtCHF(s.fcf));
  setVal("kpi-yoc", fmtPct(s.yoc));
  setVal("kpi-coc", fmtPct(s.coc));
  setVal("kpi-devspread", fmtPct(s.devSpread));
  setVal("kpi-exit", fmtMio(s.exitValue));
  setVal("kpi-projirr", fmtPct(s.projectIrr));
  setVal("kpi-eqirr", fmtPct(s.equityIrr));
  setVal("kpi-moic", fmtMult(s.moic));
  setVal("kpi-dscr", fmtMult(s.dscr));

  // Button state
  document.querySelectorAll(".scenario-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.scenario === scenario);
  });

  // Color tiles
  document.querySelectorAll(".kpi-tile.scenario-aware").forEach(el => {
    el.classList.remove("alert", "success");
    if (s.color) el.classList.add(s.color);
  });

  // Active scenario label
  const lbl = document.getElementById("active-scenario-label");
  if (lbl) lbl.textContent = s.label;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".scenario-btn").forEach(btn => {
    btn.addEventListener("click", () => setActive(btn.dataset.scenario));
  });
  setActive("base");

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
