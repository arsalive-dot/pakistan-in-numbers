/* Pakistan in Numbers — page behaviour.
   Tabs, sortable tables, the province explorer and the chart switcher.
   Every control on every page is wired here and does what it says. */

(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* Mark the current page in the header navigation. */
  function markNav() {
    var here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a").forEach(function (a) {
      if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    });
  }

  /* Tab groups: buttons with data-tab, panels with matching data-panel. */
  function wireTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var buttons = group.querySelectorAll("[data-tab]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-tab");
          buttons.forEach(function (b) { b.classList.toggle("active", b === btn); });
          group.querySelectorAll("[data-panel]").forEach(function (panel) {
            panel.hidden = panel.getAttribute("data-panel") !== target;
          });
        });
      });
    });
  }

  /* Sortable tables: click a <th data-sort> to sort its column. */
  function wireSortable() {
    document.querySelectorAll("table[data-sortable] th").forEach(function (th) {
      th.addEventListener("click", function () {
        var table = th.closest("table");
        var body = table.querySelector("tbody");
        var idx = Array.prototype.indexOf.call(th.parentNode.children, th);
        var numeric = th.hasAttribute("data-numeric");
        var asc = th.getAttribute("data-dir") !== "asc";
        var rows = Array.prototype.slice.call(body.rows);
        rows.sort(function (a, b) {
          var av = a.cells[idx].textContent.trim();
          var bv = b.cells[idx].textContent.trim();
          if (numeric) return asc ? parseFloat(av) - parseFloat(bv) : parseFloat(bv) - parseFloat(av);
          return asc ? av.localeCompare(bv) : bv.localeCompare(av);
        });
        rows.forEach(function (r) { body.appendChild(r); });
        table.querySelectorAll("th").forEach(function (h) { h.removeAttribute("data-dir"); });
        th.setAttribute("data-dir", asc ? "asc" : "desc");
        th.setAttribute("aria-sort", asc ? "ascending" : "descending");
      });
    });
  }

  /* Regions page: click a province card to show its detail panel. */
  function wireProvinces() {
    var panel = document.getElementById("province-detail");
    if (!panel) return;
    var cards = document.querySelectorAll("[data-province]");
    function show(id) {
      var p = window.PAK.provinces.find(function (x) { return x.id === id; });
      if (!p) return;
      cards.forEach(function (c) { c.classList.toggle("selected", c.getAttribute("data-province") === id); });
      var density = Math.round((p.pop * 1000000) / p.area);
      panel.querySelector(".detail-name").textContent = p.name;
      panel.querySelector(".detail-capital").textContent = "Capital: " + p.capital;
      panel.querySelector(".detail-pop").textContent = p.pop.toFixed(1) + " million";
      panel.querySelector(".detail-share").textContent = p.share.toFixed(1) + "% of Pakistan";
      panel.querySelector(".detail-area").textContent = p.area.toLocaleString("en-US") + " km²";
      panel.querySelector(".detail-density").textContent = density.toLocaleString("en-US") + " people per km²";
      panel.querySelector(".detail-urban").textContent = p.urban.toFixed(1) + "% urban";
      panel.querySelector(".detail-note").textContent = p.note;
      panel.hidden = false;
    }
    cards.forEach(function (c) {
      c.addEventListener("click", function () { show(c.getAttribute("data-province")); });
    });
    show("punjab");
  }

  /* Home chart switcher: one chart area, three metrics. */
  function wireChartSwitch() {
    var host = document.getElementById("hero-chart");
    if (!host) return;
    var buttons = document.querySelectorAll("[data-metric]");
    function draw(key, valueKey, unit, label) {
      host.innerHTML = "";
      var rows = window.PAK[key];
      if (key === "gdpGrowth" || key === "inflation") {
        window.PAKCharts.bar(host, rows.map(function (r) { return { label: String(r.year), value: r.v }; }), { unit: unit, label: label });
      } else {
        window.PAKCharts.line(host, rows, valueKey, { unit: unit, label: label });
      }
      document.getElementById("hero-chart-note").textContent = label;
    }
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.toggle("active", b === btn); });
        draw(btn.getAttribute("data-metric"), btn.getAttribute("data-value") || "v",
          btn.getAttribute("data-unit") || "", btn.getAttribute("data-label") || "");
      });
    });
    draw("popTrend", "pop", "m", "Population of Pakistan by census, 1951–2023 (millions). Source: Pakistan Bureau of Statistics.");
  }

  /* Economy page: switch the GDP chart between nominal GDP and per capita. */
  function wireGdpSwitch() {
    var host = document.getElementById("gdp-chart");
    if (!host) return;
    var buttons = document.querySelectorAll("[data-gdp]");
    function draw(key, unit, label) {
      host.innerHTML = "";
      window.PAKCharts.line(host, window.PAK[key], "v", { unit: unit, label: label });
      document.getElementById("gdp-chart-note").textContent = label;
    }
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.toggle("active", b === btn); });
        draw(btn.getAttribute("data-gdp"), btn.getAttribute("data-unit") || "", btn.getAttribute("data-label") || "");
      });
    });
    draw("gdpNominal", "bn $", "Nominal GDP in current US$ billions, 2019–2024. Source: World Bank.");
  }

  ready(function () {
    markNav();
    wireTabs();
    wireSortable();
    wireProvinces();
    wireChartSwitch();
    wireGdpSwitch();
    window.PAKCharts.render();
  });
})();
