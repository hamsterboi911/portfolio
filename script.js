(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // fade in cards as they appear
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // numbers that count up at the top (3.18 keeps its two decimals)
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    if (reduce) { el.textContent = target.toFixed(dec); return; }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / 1000, 1);
      el.textContent = (target * p).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // highlight the menu link of the section you are reading
  var links = document.querySelectorAll(".nav a");
  if ("IntersectionObserver" in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s) navObs.observe(s);
    });
  }

  // filter buttons for projects and grades
  document.querySelectorAll(".filters").forEach(function (group) {
    var grid = document.getElementById(group.getAttribute("data-target"));
    if (!grid) return;
    var buttons = group.querySelectorAll(".chip-btn");
    var items = grid.querySelectorAll(".item");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.classList.toggle("active", b === btn); });
        items.forEach(function (item) {
          var show = f === "all" || item.getAttribute("data-cat") === f;
          item.hidden = !show;
          if (show) item.classList.add("in");
        });
      });
    });
  });
})();
