/* =========================================================
   program.js – day tabs (keyboard friendly) and filtering
   the table rows by stage (DOM manipulation)
   ========================================================= */

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(tab, setFocus) {
  tabs.forEach(function (t) {
    const selected = t === tab;
    t.setAttribute("aria-selected", String(selected));
    t.setAttribute("aria-pressed", String(selected));
    t.tabIndex = selected ? 0 : -1;
  });
  panels.forEach(function (panel) {
    panel.hidden = panel.id !== tab.getAttribute("aria-controls");
  });
  if (setFocus) tab.focus();
}

tabs.forEach(function (tab, index) {
  tab.addEventListener("click", function () {
    activateTab(tab, false);
  });

  // Left / right arrows move between the tabs
  tab.addEventListener("keydown", function (event) {
    let next = null;
    if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
    if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === "Home") next = tabs[0];
    if (event.key === "End") next = tabs[tabs.length - 1];
    if (next) {
      event.preventDefault();
      activateTab(next, true);
    }
  });
});

// Show only the rows of the chosen stage
document.getElementById("stage-filter").addEventListener("change", function () {
  const stage = this.value;
  let visible = 0;

  document.querySelectorAll("tbody tr").forEach(function (row) {
    const show = stage === "all" || row.dataset.stage === stage || row.dataset.stage === "—";
    row.hidden = !show;
    if (show && row.dataset.stage !== "—") visible++;
  });

  document.getElementById("program-note").textContent =
    stage === "all"
      ? "Set times can change. Check this page on the day."
      : "Showing " + visible + " shows on " + stage + " across the four days.";
});

// If today is a festival day, open that day automatically (Date)
(function openToday() {
  const today = new Date().toISOString().slice(0, 10);
  const day = FESTIVAL.days.find(function (d) {
    return d.date === today;
  });
  if (day) activateTab(document.getElementById("tab-" + day.id), false);
})();
