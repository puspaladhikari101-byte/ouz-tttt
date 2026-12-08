import { resolveFiscalPeriod } from "./fiscal-calendar.js";

const nav = document.querySelector("#primary-nav");
const sectionLabel = document.querySelector("#current-section");
const pageContent = document.querySelector("#page-content");
const dateInput = document.querySelector("#ad-date");
const dateResult = document.querySelector("#date-result");

const views = {
  dashboard: "Dashboard",
  transactions: "Record Transaction",
  courses: "3-Installment Courses",
  inventory: "Inventory: Beans & Machines",
  reports: "Fiscal Reports",
};

function renderDateResult() {
  const period = resolveFiscalPeriod(dateInput.value);
  if (!period) {
    dateResult.classList.add("is-empty");
    document.querySelector("#result-fy").textContent = "Outside the mapped dates";
    document.querySelector("#result-month").textContent = "Choose a date from 17 Jul 2025 to 16 Jul 2028";
    document.querySelector("#result-range").textContent = "The date must fall inside one of the mapped fiscal years.";
    document.querySelector("#result-admonth").textContent = "";
    return;
  }

  dateResult.classList.remove("is-empty");
  document.querySelector("#result-fy").textContent = `FY ${period.fyLabel}`;
  document.querySelector("#result-month").textContent = `${period.nepaliMonth} · Month ${period.monthNumber}`;
  document.querySelector("#result-range").textContent = period.adRangeLabel;
  document.querySelector("#result-admonth").textContent = `AD calendar month · ${period.adCalendarMonth}`;
}

dateInput.addEventListener("input", renderDateResult);
renderDateResult();

function updateView(view) {
  const title = views[view];
  if (!title) return;
  sectionLabel.textContent = title;
  nav.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.dataset.view === view;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  pageContent.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== view;
  });
  if (view === "dashboard") {
    pageContent.querySelector(".dashboard-view").hidden = false;
  }
  if (view !== "dashboard" && !pageContent.querySelector(`[data-view-panel="${view}"]`)) {
    const panel = document.createElement("section");
    panel.className = "panel placeholder-panel";
    panel.dataset.viewPanel = view;
    panel.innerHTML = `<span class="placeholder-icon">✳</span><p class="eyebrow">OUZ COFFEE WORKSPACE</p><h1>${title}</h1><p>This workspace is ready for your ${title.toLowerCase()} tools.</p><span class="coming-soon">Workspace section</span>`;
    pageContent.append(panel);
  }
}

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-view]");
  if (!link) return;
  event.preventDefault();
  const view = link.dataset.view;
  history.replaceState(null, "", `#${view}`);
  updateView(view);
});

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.dataset.go;
    history.replaceState(null, "", `#${view}`);
    updateView(view);
  });
});

const initialView = location.hash.slice(1);
if (views[initialView]) updateView(initialView);
