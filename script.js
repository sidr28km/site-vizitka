/* ===== Сайт-визитка: меню, форма, галерея ===== */
(function () {
  "use strict";

  var header = document.querySelector(".header");
  var nav = document.getElementById("nav");
  var burger = document.querySelector(".burger");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));

  /* --- 1. Мобильное меню --- */
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --- 2. Подсветка пункта меню при прокрутке --- */
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActive() {
    var offset = (header ? header.offsetHeight : 0) + 40;
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top - offset <= 0) {
        current = section;
      }
    });

    links.forEach(function (link) {
      link.classList.toggle(
        "is-active",
        current && link.getAttribute("href") === "#" + current.id
      );
    });
  }

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* --- 3. Год в подвале --- */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* --- 4. Проверка формы --- */
  var form = document.getElementById("feedback");
  var status = document.getElementById("form-status");

  function showError(field, text) {
    var box = document.querySelector('[data-error-for="' + field.name + '"]');
    if (box) {
      box.textContent = text;
    }
    field.classList.toggle("is-invalid", Boolean(text));
  }

  function checkName(field) {
    var value = field.value.trim();
    if (value.length < 2) {
      showError(field, "Введите имя: хотя бы 2 буквы");
      return false;
    }
    showError(field, "");
    return true;
  }

  function checkEmail(field) {
    var value = field.value.trim();
    /* Простая проверка: есть собака, точка после неё и нет пробелов */
    var ok = /^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-Я]{2,}$/.test(value);
    if (!ok) {
      showError(field, "Почта должна быть вида ivan@mail.ru");
      return false;
    }
    showError(field, "");
    return true;
  }

  function checkMessage(field) {
    if (field.value.trim().length < 10) {
      showError(field, "Напишите хотя бы 10 символов");
      return false;
    }
    showError(field, "");
    return true;
  }

  if (form) {
    var nameField = form.elements.name;
    var emailField = form.elements.email;
    var messageField = form.elements.message;

    nameField.addEventListener("blur", function () { checkName(nameField); });
    emailField.addEventListener("blur", function () { checkEmail(emailField); });
    messageField.addEventListener("blur", function () { checkMessage(messageField); });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var okName = checkName(nameField);
      var okEmail = checkEmail(emailField);
      var okMessage = checkMessage(messageField);

      if (!(okName && okEmail && okMessage)) {
        status.textContent = "";
        status.style.color = "";
        var firstBad = form.querySelector(".is-invalid");
        if (firstBad) {
          firstBad.focus();
        }
        return;
      }

      status.style.color = "#1a7f37";
      status.textContent =
        "Спасибо, " + nameField.value.trim() + "! Сообщение отправлено. Я отвечу на " +
        emailField.value.trim() + " в течение дня.";
      form.reset();
      [nameField, emailField, messageField].forEach(function (f) {
        f.classList.remove("is-invalid");
      });
    });
  }

  /* --- 5. Просмотр картинки из галереи --- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = lightbox ? lightbox.querySelector(".lightbox__img") : null;
  var lightboxTitle = lightbox ? lightbox.querySelector(".lightbox__title") : null;
  var closeBtn = lightbox ? lightbox.querySelector(".lightbox__close") : null;
  var lastFocused = null;

  function openLightbox(src, title, alt) {
    if (!lightbox) { return; }
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || title || "";
    lightboxTitle.textContent = title || "";
    lightbox.hidden = false;
    closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) { return; }
    lightbox.hidden = true;
    lightboxImg.src = "";
    if (lastFocused) { lastFocused.focus(); }
  }

  Array.prototype.forEach.call(document.querySelectorAll(".card__button"), function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      openLightbox(btn.dataset.full, btn.dataset.title, img ? img.alt : "");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) { closeLightbox(); }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
