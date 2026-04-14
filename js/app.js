(function () {
  "use strict";

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  var tabButtons = document.querySelectorAll(".menu-tabs__btn");
  var panels = document.querySelectorAll(".menu-panel");
  var form = document.getElementById("cta-form");
  var formNote = document.getElementById("form-note");
  function closeNav() {
    if (!burger || !nav) return;
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }

  function toggleNav() {
    if (!burger || !nav) return;
    var open = !burger.classList.contains("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  if (burger && nav) {
    burger.addEventListener("click", toggleNav);
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var tab = btn.getAttribute("data-tab");
      tabButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach(function (panel) {
        var match = panel.getAttribute("data-panel") === tab;
        panel.classList.toggle("is-active", match);
        panel.hidden = !match;
      });
    });
  });

  if (form && formNote) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var phone = form.querySelector("#phone");
      var value = phone && phone.value.trim();
      if (!value) {
        formNote.textContent = "Введите номер телефона.";
        return;
      }
      formNote.textContent = "Спасибо! Мы перезвоним в ближайшие минуты.";
      form.reset();
    });
  }

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
