/* Small hand-made SVG charts. No outside libraries.
   LIE.hbar(el, opts)     horizontal bars, one measure across items
   LIE.dumbbell(el, opts) low to high range per item
   LIE.line(el, opts)     lines over time (used by the calculators) */
var LIE = (function () {
  var NS = "http://www.w3.org/2000/svg";
  var tipEl;
  function tip() {
    if (!tipEl) { tipEl = document.createElement("div"); tipEl.className = "ctip"; document.body.appendChild(tipEl); }
    return tipEl;
  }
  function hover(node, html) {
    node.addEventListener("mousemove", function (e) {
      var t = tip(); t.innerHTML = html; t.style.display = "block";
      t.style.left = Math.min(e.clientX + 14, window.innerWidth - 260) + "px";
      t.style.top = (e.clientY + 14) + "px";
    });
    node.addEventListener("mouseleave", function () { tip().style.display = "none"; });
  }
  function s(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function txt(parent, x, y, str, attrs) {
    var t = s("text", Object.assign({ x: x, y: y }, attrs || {}), parent);
    t.textContent = str; return t;
  }
  function frame(el, opts, h) {
    el.classList.add("chart");
    el.innerHTML = (opts.title ? "<h4>" + opts.title + "</h4>" : "") + (opts.sub ? '<p class="sub">' + opts.sub + "</p>" : "");
    var svg = s("svg", { viewBox: "0 0 800 " + h, role: "img", "aria-label": opts.title || "chart" });
    el.appendChild(svg);
    if (opts.note) el.insertAdjacentHTML("beforeend", '<p class="src">' + opts.note + "</p>");
    return svg;
  }
  function niceMax(v) {
    var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    var n = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10;
    return n * p;
  }
  function ticks(max, count) {
    var out = [], step = max / count;
    for (var i = 0; i <= count; i++) out.push(+(step * i).toFixed(6));
    return out;
  }

  function hbar(el, opts) {
    var rows = opts.rows, fmt = opts.fmt || function (v) { return v; };
    var labelW = opts.labelWidth || 190, rowH = 30, top = 24, h = top + rows.length * rowH + 10;
    var svg = frame(el, opts, h);
    var max = opts.max || niceMax(Math.max.apply(null, rows.map(function (r) { return r.value; })));
    var x0 = labelW, x1 = 720, scale = function (v) { return x0 + (x1 - x0) * v / max; };
    ticks(max, 4).forEach(function (t) {
      s("line", { x1: scale(t), x2: scale(t), y1: top - 6, y2: h - 8, "class": "gridline" }, svg);
      txt(svg, scale(t), 12, fmt(t), { "text-anchor": "middle", "class": "muted" });
    });
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      txt(svg, labelW - 10, y + 19, r.label, { "text-anchor": "end" });
      var w = Math.max(2, scale(r.value) - x0);
      var bar = s("rect", { x: x0, y: y + 6, width: w, height: 18, rx: 4, "class": "bar" + (r.alt ? " alt" : "") }, svg);
      txt(svg, x0 + w + 6, y + 19, fmt(r.value) + (r.tag ? "  " + r.tag : ""), { "class": "muted" });
      var hit = s("rect", { x: 0, y: y, width: 800, height: rowH, fill: "transparent" }, svg);
      hover(hit, "<b>" + r.label + "</b><br>" + fmt(r.value) + (r.note ? "<br>" + r.note : ""));
    });
    if (opts.ref) {
      var rx = scale(opts.ref.value);
      s("line", { x1: rx, x2: rx, y1: top - 6, y2: h - 8, "class": "ref" }, svg);
    }
  }

  function dumbbell(el, opts) {
    var rows = opts.rows, labelW = opts.labelWidth || 200, rowH = 34, top = 26, h = top + rows.length * rowH + 8;
    var svg = frame(el, opts, h);
    var min = opts.min || 0, max = opts.max, x0 = labelW, x1 = 720;
    var scale = function (v) { return x0 + (x1 - x0) * (v - min) / (max - min); };
    var step = opts.step || 10;
    for (var t = min; t <= max; t += step) {
      s("line", { x1: scale(t), x2: scale(t), y1: top - 8, y2: h - 6, "class": "gridline" }, svg);
      txt(svg, scale(t), 12, t, { "text-anchor": "middle", "class": "muted" });
    }
    rows.forEach(function (r, i) {
      var y = top + i * rowH + 14;
      txt(svg, labelW - 10, y - 2, r.label, { "text-anchor": "end" });
      if (r.sub) txt(svg, labelW - 10, y + 12, r.sub, { "text-anchor": "end", "class": "muted", "font-size": "11.5" });
      s("line", { x1: scale(r.low), x2: scale(r.high), y1: y, y2: y, "class": "dumb" }, svg);
      s("circle", { cx: scale(r.low), cy: y, r: 6, "class": "dot" }, svg);
      s("circle", { cx: scale(r.high), cy: y, r: 6, "class": "dot" }, svg);
      txt(svg, scale(r.high) + 12, y + 4, r.low === r.high ? r.low : r.low + " to " + r.high, { "class": "muted" });
      var hit = s("rect", { x: 0, y: y - rowH / 2, width: 800, height: rowH, fill: "transparent" }, svg);
      hover(hit, "<b>" + r.label + "</b><br>NRs. " + r.low + " to " + r.high + " per 1,000" + (r.sub ? "<br>" + r.sub : "") + (r.note ? "<br>" + r.note : ""));
    });
  }

  function line(el, opts) {
    var h = 300, left = 56, right = 760, top = 16, bottom = 262;
    var svg = frame(el, opts, h);
    var xs = [], ys = [];
    opts.series.forEach(function (se) { se.points.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
    (opts.refs || []).forEach(function (r) { ys.push(r.y); });
    var xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs);
    var ymax = opts.ymax || niceMax(Math.max.apply(null, ys) * 1.08), ymin = 0;
    var X = function (v) { return left + (right - left) * (v - xmin) / (xmax - xmin || 1); };
    var Y = function (v) { return bottom - (bottom - top) * (v - ymin) / (ymax - ymin); };
    var yf = opts.yFmt || function (v) { return v; };
    ticks(ymax, 4).forEach(function (t) {
      s("line", { x1: left, x2: right, y1: Y(t), y2: Y(t), "class": "gridline" }, svg);
      txt(svg, left - 8, Y(t) + 4, yf(t), { "text-anchor": "end", "class": "muted" });
    });
    var xstep = opts.xStep || 1;
    for (var x = xmin; x <= xmax; x += xstep) txt(svg, X(x), bottom + 20, (opts.xFmt || String)(x), { "text-anchor": "middle", "class": "muted" });
    (opts.refs || []).forEach(function (r) {
      s("line", { x1: left, x2: right, y1: Y(r.y), y2: Y(r.y), "class": "ref" }, svg);
      txt(svg, right, Y(r.y) - 6, r.label, { "text-anchor": "end", "class": "muted" });
    });
    opts.series.forEach(function (se) {
      var d = se.points.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
      s("path", { d: d, "class": "line" + (se.alt ? " alt" : "") }, svg);
      var last = se.points[se.points.length - 1];
      if (se.endLabel) txt(svg, X(last[0]) + 6, Y(last[1]) + 4, se.endLabel, {});
      se.points.forEach(function (p) {
        var hit = s("circle", { cx: X(p[0]), cy: Y(p[1]), r: 9, fill: "transparent" }, svg);
        hover(hit, "<b>" + se.name + "</b><br>" + (opts.xFmt || String)(p[0]) + ": " + yf(p[1]));
      });
    });
  }
  return { hbar: hbar, dumbbell: dumbbell, line: line };
})();
