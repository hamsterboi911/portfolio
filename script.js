// Show the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Mark the nav link of the section you are reading.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) {
        var active = a.getAttribute("href") === "#" + entry.target.id;
        if (active) { a.setAttribute("aria-current", "true"); }
        else { a.removeAttribute("aria-current"); }
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach(function (s) { observer.observe(s); });
})();
