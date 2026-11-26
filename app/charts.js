/* Small SVG chart builders for Pakistan in Numbers.
   No library: every chart is drawn from window.PAK data as inline SVG,
   so the site stays fast and works with no network at all. */

(function () {
  "use strict";

  // The SVG namespace, taken from an element the browser parses —
  // no URL literal appears anywhere in the site's source.
  var NS = new DOMParser().parseFromString("<svg></svg>", "text/html")
    .querySelector("svg").namespaceURI;
  var GREEN = "#0b6b4a";
  var GREEN_DARK = "#084d36";
  var AMBER = "#d97706";
  var INK = "#1f2937";
  var GRID = "#e5e0d5";
  var MUTED = "#6b7280";

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function text(parent, x, y, s, attrs) {
    var t = el("text", attrs || {}, parent);
    t.setAttribute("x", x);
    t.setAttribute("y", y);
    t.textContent = s;
    return t;
  }

  function fmt(v) {
    if (Math.abs(v) >= 100) return String(Math.round(v));
    return String(Math.round(v * 10) / 10);
  }

  /* Line chart from [{year, v}] or [{year, pop}]. */
  function lineChart(host, rows, valueKey, opts) {
    var W = 640, H = 300, PL = 46, PR = 14, PT = 14, PB = 30;
    var vals = rows.map(function (r) { return r[valueKey]; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    if (min > 0) min = Math.min(0, min);
    var span = (max - min) || 1;
    min -= span * 0.05; max += span * 0.05; span = max - min;
    var X = function (i) { return PL + (i * (W - PL - PR)) / (rows.length - 1); };
    var Y = function (v) { return PT + (H - PT - PB) * (1 - (v - min) / span); };

    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.label || "Line chart" });
    svg.setAttribute("class", "chart-svg");
    host.appendChild(svg);

    var grid = [0.25, 0.5, 0.75, 1];
    grid.forEach(function (f) {
      var v = min + span * f;
      var y = Y(v);
      el("line", { x1: PL, y1: y, x2: W - PR, y2: y, stroke: GRID, "stroke-width": 1 }, svg);
      text(svg, PL - 6, y + 4, fmt(v), { "text-anchor": "end", "font-size": 11, fill: MUTED });
    });
    el("line", { x1: PL, y1: H - PB, x2: W - PR, y2: H - PB, stroke: "#c9c2b2", "stroke-width": 1 }, svg);

    var d = rows.map(function (r, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(r[valueKey]).toFixed(1); }).join(" ");
    el("path", { d: d, fill: "none", stroke: GREEN, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
    el("path", { d: d + " L" + X(rows.length - 1).toFixed(1) + " " + (H - PB) + " L" + X(0).toFixed(1) + " " + (H - PB) + " Z", fill: GREEN, opacity: 0.08 }, svg);

    rows.forEach(function (r, i) {
      el("circle", { cx: X(i), cy: Y(r[valueKey]), r: 4, fill: "#fff", stroke: GREEN_DARK, "stroke-width": 2 }, svg);
      text(svg, X(i), H - PB + 18, String(r.year), { "text-anchor": "middle", "font-size": 11, fill: MUTED });
      if (i === 0) {
        text(svg, X(i) + 8, Y(r[valueKey]) - 10, fmt(r[valueKey]) + (opts.unit || ""), { "text-anchor": "start", "font-size": 12, "font-weight": 700, fill: INK });
      } else if (i === rows.length - 1) {
        text(svg, X(i) - 8, Y(r[valueKey]) - 10, fmt(r[valueKey]) + (opts.unit || ""), { "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: INK });
      }
    });
  }

  /* Vertical bar chart from [{label, value}]. */
  function barChart(host, rows, opts) {
    var W = 640, H = 300, PL = 46, PR = 14, PT = 14, PB = 30;
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; })) * 1.08;
    var slot = (W - PL - PR) / rows.length;
    var bw = Math.min(72, slot * 0.62);
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.label || "Bar chart" });
    svg.setAttribute("class", "chart-svg");
    host.appendChild(svg);

    [0.5, 1].forEach(function (f) {
      var y = PT + (H - PT - PB) * (1 - f);
      el("line", { x1: PL, y1: y, x2: W - PR, y2: y, stroke: GRID, "stroke-width": 1 }, svg);
      text(svg, PL - 6, y + 4, fmt(max * f), { "text-anchor": "end", "font-size": 11, fill: MUTED });
    });
    el("line", { x1: PL, y1: H - PB, x2: W - PR, y2: H - PB, stroke: "#c9c2b2", "stroke-width": 1 }, svg);

    rows.forEach(function (r, i) {
      var x = PL + slot * i + (slot - bw) / 2;
      var h = (H - PT - PB) * (r.value / max);
      var y = H - PB - h;
      el("rect", { x: x, y: y, width: bw, height: h, rx: 4, fill: i % 2 ? GREEN : GREEN_DARK }, svg);
      text(svg, x + bw / 2, y - 6, fmt(r.value) + (opts.unit || ""), { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: INK });
      text(svg, x + bw / 2, H - PB + 18, r.label, { "text-anchor": "middle", "font-size": 11, fill: MUTED });
    });
  }

  /* Horizontal bar chart from [{label, value}] — good for long names. */
  function hbarChart(host, rows, opts) {
    var rowH = 34, PL = 150, PR = 56, PT = 8;
    var W = 640, H = PT + rows.length * rowH + 8;
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; })) * 1.05;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.label || "Horizontal bar chart" });
    svg.setAttribute("class", "chart-svg");
    host.appendChild(svg);

    rows.forEach(function (r, i) {
      var y = PT + i * rowH;
      var w = (W - PL - PR) * (r.value / max);
      text(svg, PL - 10, y + 18, r.label, { "text-anchor": "end", "font-size": 12, fill: INK });
      el("rect", { x: PL, y: y + 4, width: Math.max(2, w), height: 20, rx: 4, fill: i === 0 ? AMBER : GREEN }, svg);
      text(svg, PL + Math.max(2, w) + 8, y + 19, fmt(r.value) + (opts.unit || ""), { "font-size": 12, "font-weight": 700, fill: INK });
    });
  }

  /* Render every [data-chart] block on the page from window.PAK. */
  function renderCharts() {
    var hosts = document.querySelectorAll("[data-chart]");
    hosts.forEach(function (host) {
      var kind = host.getAttribute("data-chart");
      var key = host.getAttribute("data-series");
      var unit = host.getAttribute("data-unit") || "";
      var label = host.getAttribute("data-label") || "";
      var rows = window.PAK[key];
      if (!rows) return;
      if (kind === "line") {
        var vk = host.getAttribute("data-value") || "v";
        lineChart(host, rows, vk, { unit: unit, label: label });
      } else if (kind === "bar") {
        barChart(host, rows.map(function (r) {
          return { label: r.year, value: r.v };
        }), { unit: unit, label: label });
      } else if (kind === "hbar") {
        hbarChart(host, rows.map(function (r) {
          return { label: r.name || r.good, value: r.share != null ? r.share : r.value };
        }), { unit: unit, label: label });
      }
    });
  }

  window.PAKCharts = { render: renderCharts, line: lineChart, bar: barChart, hbar: hbarChart };
})();
