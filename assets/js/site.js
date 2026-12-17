// Footer year.
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the top-bar link for the section on screen (forest green).
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".topbar a[href^='#']"));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  byId.about = byId.top; // the About section belongs to the name link
  var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove("is-current"); });
      var link = byId[e.target.id];
      if (link) link.classList.add("is-current");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { io.observe(s); });
})();
