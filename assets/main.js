(function () {
  "use strict";
  var P = window.PROFILE, PROJECTS = window.PROJECTS, CATS = window.CATEGORIES, EXP = window.EXPERIENCE;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function links(p) {
    var out = [];
    if (p.links.live) out.push('<a href="' + esc(p.links.live) + '" target="_blank" rel="noopener">Live site ↗</a>');
    if (p.links.code) out.push('<a href="' + esc(p.links.code) + '" target="_blank" rel="noopener">Source code ↗</a>');
    if (p.private && !p.links.code) out.push('<span class="muted">' + esc(p.privateNote || "Private repository: walkthrough on request") + "</span>");
    if (p.status) out.push('<span class="muted">' + esc(p.status) + "</span>");
    return out.join("");
  }
  function chips(list) {
    return '<ul class="chips" aria-label="Tech stack">' + list.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
  }
  function metrics(list) {
    if (!list || !list.length) return "";
    return '<div class="metrics">' + list.map(function (m) {
      return '<div><div class="metric__v">' + esc(m.v) + '</div><div class="metric__l">' + esc(m.l) + "</div></div>";
    }).join("") + "</div>";
  }

  // Profile
  $("[data-name]").textContent = P.name;
  $("[data-role]").textContent = P.role;
  $("[data-intro]").textContent = P.intro;
  $("[data-github]").href = P.github;
  $("[data-count-projects]").textContent = PROJECTS.length;
  $("[data-company-name]").textContent = P.company.name;
  $("[data-company-blurb]").textContent = P.company.blurb;
  $("[data-company-url]").href = P.company.url;
  $("[data-year]").textContent = new Date().getFullYear();

  // Featured
  $("[data-featured]").innerHTML = PROJECTS.filter(function (p) { return p.featured; }).map(function (p) {
    return '<article class="card reveal" id="' + esc(p.id) + '">' +
      '<div class="card__meta mono"><span>' + esc(p.year) + "</span><span>" + esc(p.role) + "</span>" +
      (p.private ? '<span class="lock">● private repo</span>' : "") + "</div>" +
      "<h3>" + esc(p.title) + "</h3>" +
      '<p class="card__tag">' + esc(p.tagline) + "</p>" +
      '<p class="card__summary">' + esc(p.summary) + "</p>" +
      metrics(p.metrics) +
      (p.notes ? '<p class="card__notes">' + esc(p.notes) + "</p>" : "") +
      chips(p.stack) +
      '<div class="links">' + links(p) + "</div></article>";
  }).join("");

  // Index + filters
  var current = "all";
  function count(id) {
    return id === "all" ? PROJECTS.length : PROJECTS.filter(function (p) { return p.cats.indexOf(id) > -1; }).length;
  }
  function renderFilters() {
    $("[data-filters]").innerHTML = CATS.map(function (c) {
      return '<button type="button" class="filter" data-cat="' + c.id + '" aria-pressed="' + (c.id === current) + '">' +
        esc(c.label) + '<span class="n">' + count(c.id) + "</span></button>";
    }).join("");
  }
  function renderIndex() {
    var list = PROJECTS.filter(function (p) { return current === "all" || p.cats.indexOf(current) > -1; });
    $("[data-index]").innerHTML = list.length ? list.map(function (p, i) {
      return '<li class="row"><details><summary>' +
        '<span class="row__year mono">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="row__title">' + esc(p.title) + "</span>" +
        '<span class="row__tag">' + esc(p.tagline) + "</span>" +
        '<span class="row__role mono">' + esc(p.role.split("·")[0].trim()) + "</span>" +
        '<span class="row__plus" aria-hidden="true">+</span></summary>' +
        '<div class="row__body"><p>' + esc(p.summary) + "</p>" + metrics(p.metrics) + chips(p.stack) +
        '<div class="links">' + links(p) + "</div></div></details></li>";
    }).join("") : '<li class="empty">No projects in this category yet.</li>';
  }
  $("[data-filters]").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    current = b.getAttribute("data-cat");
    renderFilters();
    renderIndex();
    $('[data-cat="' + current + '"]').focus();
  });
  renderFilters();
  renderIndex();

  // Experience
  $("[data-experience]").innerHTML = EXP.map(function (x) {
    return '<li class="reveal"><span class="when mono">' + esc(x.when) + "</span><div><h3>" + esc(x.org) +
      '</h3><p class="role">' + esc(x.role) + "</p><p>" + esc(x.text) + "</p></div></li>";
  }).join("");

  // Recognition + education
  $("[data-awards]").innerHTML = (window.ACHIEVEMENTS || []).map(function (a) {
    return '<li class="reveal"><span class="award__t">' + esc(a.title) + '</span><span class="award__d">' + esc(a.detail) + "</span></li>";
  }).join("");
  var E = window.EDUCATION;
  if (E) $("[data-education]").innerHTML = '<span class="mono">Education</span> ' + esc(E.degree) + " · " + esc(E.school) + " · " + esc(E.when);

  // Contact (only filled-in channels are shown)
  var ch = [
    P.email && { k: "Email", v: P.email, href: "mailto:" + P.email },
    P.linkedin && { k: "LinkedIn", v: "LinkedIn ↗", href: P.linkedin },
    { k: "GitHub", v: P.github.replace("https://", "") + " ↗", href: P.github },
    { k: "Studio", v: "Rebuilt Pixel ↗", href: P.company.url },
    P.resume && { k: "Résumé", v: "Download PDF ↗", href: P.resume },
  ].filter(Boolean);
  $("[data-contact]").innerHTML = ch.map(function (c) {
    var ext = c.href.indexOf("mailto:") !== 0;
    return '<li><a href="' + esc(c.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") +
      '><span class="k mono">' + esc(c.k) + '</span><span class="v">' + esc(c.v) + "</span></a></li>";
  }).join("");

  // Theme toggle
  $("[data-theme-toggle]").addEventListener("click", function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // Reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
