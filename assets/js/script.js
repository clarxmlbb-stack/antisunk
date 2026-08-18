document.addEventListener("DOMContentLoaded", function () {

  const siteNav = document.querySelector(".site-nav");

  if (siteNav) {
    const navToggle = document.createElement("button");

    navToggle.className = "nav-toggle";
    navToggle.type = "button";
    navToggle.setAttribute("aria-label", "Toggle navigation");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.innerHTML = "☰";

    const headerContainer = document.querySelector(".site-header .container");

    if (headerContainer) {
      headerContainer.insertBefore(navToggle, siteNav);

      navToggle.addEventListener("click", function () {
        siteNav.classList.toggle("is-open");

        const isOpen = siteNav.classList.contains("is-open");

        navToggle.setAttribute("aria-expanded", isOpen);
        navToggle.innerHTML = isOpen ? "✕" : "☰";
      });

      const navLinks = siteNav.querySelectorAll("a");

      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.innerHTML = "☰";
        });
      });
    }
  }

  document.body.classList.add("page-loaded");

  const revealElements = document.querySelectorAll(
    "section, .card, .featured-release, .info-list, .contact-grid"
  );

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });

  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      button.classList.add("button-clicked");

      setTimeout(function () {
        button.classList.remove("button-clicked");
      }, 180);
    });
  });

  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
      card.classList.add("card-active");
    });

    card.addEventListener("mouseleave", function () {
      card.classList.remove("card-active");
    });

  });

  const memberCards = document.querySelectorAll(".member-card");

  memberCards.forEach(function (card) {

    card.addEventListener("click", function () {

      memberCards.forEach(function (otherCard) {
        if (otherCard !== card) {
          otherCard.classList.remove("member-selected");
        }
      });

      card.classList.toggle("member-selected");
    });

  });

  const musicCards = document.querySelectorAll(
    ".featured-release, .card"
  );

  musicCards.forEach(function (card) {

    card.addEventListener("click", function (event) {

      if (
        event.target.tagName === "A" ||
        event.target.tagName === "BUTTON"
      ) {
        return;
      }

      card.classList.toggle("release-selected");
    });

  });

  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    if (messageInput) {

      const counter = document.createElement("small");

      counter.className = "message-counter";
      counter.textContent = "0 characters";

      messageInput.parentElement.appendChild(counter);

      messageInput.addEventListener("input", function () {
        counter.textContent =
          messageInput.value.length + " characters";
      });
    }

    if (emailInput) {

      emailInput.addEventListener("blur", function () {

        const emailPattern =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
          emailInput.value.trim() !== "" &&
          !emailPattern.test(emailInput.value)
        ) {
          emailInput.classList.add("input-error");
        } else {
          emailInput.classList.remove("input-error");
        }

      });
    }

    contactForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        showFormMessage(
          contactForm,
          "Please complete all required fields.",
          "error"
        );
        return;
      }

      const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        showFormMessage(
          contactForm,
          "Please enter a valid email address.",
          "error"
        );
        return;
      }

      showFormMessage(
        contactForm,
        "Thank you, " + name +
        "! Your message has been received by ANTI SUNK.",
        "success"
      );

      contactForm.reset();

      const counter =
        contactForm.querySelector(".message-counter");

      if (counter) {
        counter.textContent = "0 characters";
      }

    });
  }

  function showFormMessage(form, message, type) {

    let formMessage =
      form.querySelector(".form-message");

    if (!formMessage) {
      formMessage = document.createElement("div");
      formMessage.className = "form-message";
      form.insertBefore(formMessage, form.firstChild);
    }

    formMessage.textContent = message;

    formMessage.className =
      "form-message " + type;

    formMessage.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  }

  const internalLinks =
    document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId =
        link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target =
        document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });

  const backToTop =
    document.createElement("button");

  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.innerHTML = "↑";
  backToTop.setAttribute(
    "aria-label",
    "Back to top"
  );

  document.body.appendChild(backToTop);

  window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

  });

  backToTop.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

  const footerBottom =
    document.querySelector(".footer-bottom");

  if (footerBottom) {

    footerBottom.innerHTML =
      "&copy; " +
      new Date().getFullYear() +
      " ANTI SUNK. All rights reserved.";

  }

});