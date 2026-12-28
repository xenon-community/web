(function () {
  "use strict";

  /* Mobile menu */
  var button = document.querySelector(".menu");
  var nav = document.querySelector(".nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? button.dataset.close : button.dataset.open;
  }

  button.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      button.focus();
    }
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".top")) setMenu(false);
  });

  /* XenonPad theme switch */
  var themes = document.querySelector(".themes");
  if (themes) {
    var buttons = themes.querySelectorAll("[data-theme]");
    buttons.forEach(function (item) {
      item.addEventListener("click", function () {
        var theme = item.dataset.theme;
        themes.classList.toggle("dark", theme === "dark");
        buttons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === item));
        });
        themes.querySelectorAll("[data-shot]").forEach(function (shot) {
          shot.hidden = shot.dataset.shot !== theme;
        });
      });
    });
  }
})();
