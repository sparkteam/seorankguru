(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var header = document.querySelector("[data-site-header]");
  if (!toggle || !header) return;

  toggle.addEventListener("click", function () {
    var open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();