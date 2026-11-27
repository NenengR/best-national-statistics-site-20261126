// Valdoria Statistics — hash router. Reads location.hash, renders the
// matching section into #view, marks the active nav link, and wires that
// section's controls. Unknown routes fall back to the overview.
import {
  renderOverview, renderPopulation, renderEconomy, renderHealth,
  renderEducation, renderData, wirePopulation, wireData,
} from "./views.js";

const ROUTES = {
  overview: { render: renderOverview, wire: null },
  population: { render: renderPopulation, wire: wirePopulation },
  economy: { render: renderEconomy, wire: null },
  health: { render: renderHealth, wire: null },
  education: { render: renderEducation, wire: null },
  data: { render: renderData, wire: wireData },
};

function currentRoute() {
  const name = (location.hash || "#/overview").replace(/^#\//, "").split("/")[0];
  return ROUTES[name] ? name : "overview";
}

function render() {
  const name = currentRoute();
  const view = document.getElementById("view");
  view.innerHTML = ROUTES[name].render();
  if (ROUTES[name].wire) ROUTES[name].wire();
  document.querySelectorAll(".main-nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === name);
  });
  document.title = `Valdoria Statistics — ${name[0].toUpperCase()}${name.slice(1)}`;
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
