/* Life Insurance Explained: navigation, page footer and glossary pop-ups.
   To add a new chapter: copy _template.html, give it a new file name,
   then add one line to CHAPTERS below. Nothing else is needed. */

var CHAPTERS = [
  { group: "Start" },
  { id: "home",        file: "index.html",        title: "Start here" },
  { group: "The basics" },
  { id: "how",         file: "how-it-works.html", title: "How a life insurer makes money", num: 1 },
  { id: "bonus",       file: "bonus.html",        title: "Bonuses, and what they really pay", num: 2 },
  { id: "alm",         file: "alm.html",          title: "Matching assets to promises (ALM)", num: 3 },
  { id: "invest",      file: "investments.html",  title: "Where the money is invested", num: 4 },
  { group: "Judging insurers" },
  { id: "failures",    file: "failures.html",     title: "How insurers fail", num: 5 },
  { id: "value",       file: "valuation.html",    title: "Profit and valuation", num: 6 },
  { id: "winners",     file: "winners.html",      title: "Why the good ones win", num: 7 },
  { group: "Nepal" },
  { id: "nepal",       file: "nepal.html",        title: "Nepal market today", nepal: true },
  { id: "playbook",    file: "playbook.html",     title: "Playbook for a Nepali insurer", nepal: true },
  { id: "updates",     file: "updates.html",      title: "Nepal updates log", nepal: true },
  { group: "Reference" },
  { id: "glossary",    file: "glossary.html",     title: "Glossary" },
  { id: "sources",     file: "sources.html",      title: "Sources and how to track" }
];

(function () {
  var page = document.body.getAttribute("data-page");
  var side = document.getElementById("sidebar");
  if (side) {
    var html = '<a class="brand" href="index.html">Life Insurance Explained<small>A simple guide, with a growing Nepal section</small></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false">Menu</button><nav class="nav">';
    CHAPTERS.forEach(function (c) {
      if (c.group) { html += "<h4>" + c.group + "</h4>"; return; }
      var cls = (c.id === page ? "active " : "") + (c.nepal ? "nepal" : "");
      html += '<a class="' + cls + '" href="' + c.file + '"><span class="num">' + (c.num || "") + "</span><span>" + c.title + "</span></a>";
    });
    side.innerHTML = html + "</nav>";
    var btn = side.querySelector(".menu-btn"), nav = side.querySelector(".nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Previous and next links
  var pages = CHAPTERS.filter(function (c) { return c.file; });
  var i = pages.findIndex(function (c) { return c.id === page; });
  var main = document.querySelector("main");
  if (main && i >= 0) {
    var prev = pages[i - 1], next = pages[i + 1];
    var p = '<div class="pager">';
    p += prev ? '<a href="' + prev.file + '"><small>Previous</small>' + prev.title + "</a>" : "<span></span>";
    p += next ? '<a href="' + next.file + '" style="text-align:right"><small>Next</small>' + next.title + "</a>" : "<span></span>";
    p += "</div>";
    main.insertAdjacentHTML("beforeend", p);
    var upd = document.body.getAttribute("data-updated");
    if (upd) main.insertAdjacentHTML("beforeend", '<p class="foot">Page last updated ' + upd + '. Figures are as of the dates shown beside them; check the linked source before relying on one.</p>');
  }

  // Glossary pop-ups: wrap a word as <span class="g" data-g="vnb">VNB</span>
  var G = window.GLOSSARY || {};
  var tip = null;
  function show(el) {
    var key = el.getAttribute("data-g"), e = G[key];
    if (!e) return;
    hide();
    tip = document.createElement("div");
    tip.className = "tip";
    tip.innerHTML = "<b>" + e.term + "</b>" + e.short;
    document.body.appendChild(tip);
    var r = el.getBoundingClientRect();
    var left = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 340);
    tip.style.left = Math.max(8, left) + "px";
    tip.style.top = (window.scrollY + r.bottom + 6) + "px";
  }
  function hide() { if (tip) { tip.remove(); tip = null; } }
  document.querySelectorAll(".g").forEach(function (el) {
    el.setAttribute("tabindex", "0");
    el.addEventListener("mouseenter", function () { show(el); });
    el.addEventListener("mouseleave", hide);
    el.addEventListener("focus", function () { show(el); });
    el.addEventListener("blur", hide);
    el.addEventListener("click", function (ev) { ev.stopPropagation(); tip ? hide() : show(el); });
  });
  document.addEventListener("click", hide);
})();
