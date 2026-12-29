/**
 * NOVARA — Responsive Landing Page Scripts
 * Handles mobile menu drawer, header scroll state, active section links,
 * subtle scroll reveal animations, CTA focus behaviour, and form validation.
 */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const desktopNavLinks = document.querySelectorAll(".nav-link");
  const focusContactTriggers = document.querySelectorAll("[data-focus-contact]");
  const focusFormBtn = document.getElementById("focus-form-btn");

  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const successSummary = document.getElementById("success-summary");
  const resetFormBtn = document.getElementById("reset-form-btn");

  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const serviceSelect = document.getElementById("service");
  const messageInput = document.getElementById("message");

  const currentYearEl = document.getElementById("current-year");

  /* ------------------------------------------------------------------------
     1. Footer Year
  ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll Elevation
  ------------------------------------------------------------------------ */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);

    if (window.scrollY < 100 && desktopNavLinks.length > 0) {
      desktopNavLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#home");
      });
    }
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     3. Mobile Menu Drawer
  ------------------------------------------------------------------------ */
  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileMenu.hidden = !isOpen;
    document.body.classList.toggle("menu-open", isOpen);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Smooth Focus on Contact CTAs
  ------------------------------------------------------------------------ */
  function focusContactInput() {
    if (!fullNameInput) return;

    if (formSuccess && !formSuccess.hidden && contactForm) {
      formSuccess.hidden = true;
      contactForm.hidden = false;
    }

    setTimeout(() => {
      fullNameInput.focus({ preventScroll: true });
    }, 350);
  }

  focusContactTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      setMenuOpen(false);
      focusContactInput();
    });
  });

  if (focusFormBtn) {
    focusFormBtn.addEventListener("click", () => {
      if (formSuccess && !formSuccess.hidden && contactForm) {
        formSuccess.hidden = true;
        contactForm.hidden = false;
      }
      const panel = document.querySelector(".contact-form-panel");
      if (panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (fullNameInput) {
        setTimeout(() => fullNameInput.focus({ preventScroll: true }), 260);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Active Navigation Link Tracking
  ------------------------------------------------------------------------ */
  const trackedSections = Array.from(desktopNavLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          desktopNavLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    trackedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     6. Subtle Scroll Reveal Animations
  ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealElements.length > 0) {
    document.documentElement.classList.add("js-enhanced");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -48px 0px",
        threshold: 0.08
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & Feedback
  ------------------------------------------------------------------------ */
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, message) {
    const errorEl = document.getElementById(`${input.id}-error`);
    const hasError = Boolean(message);

    input.classList.toggle("is-invalid", hasError);
    input.setAttribute("aria-invalid", String(hasError));

    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function validateName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      setFieldError(fullNameInput, "Please enter your full name.");
      return false;
    }
    if (value.length < 2) {
      setFieldError(fullNameInput, "Name must be at least 2 characters.");
      return false;
    }
    setFieldError(fullNameInput, "");
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      setFieldError(emailInput, "Please enter your email address.");
      return false;
    }
    if (!emailPattern.test(value)) {
      setFieldError(emailInput, "Please enter a valid email address (e.g., name@company.com).");
      return false;
    }
    setFieldError(emailInput, "");
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      setFieldError(messageInput, "Please include a short overview of your project.");
      return false;
    }
    if (value.length < 10) {
      setFieldError(messageInput, "Please provide at least 10 characters so we can understand your request.");
      return false;
    }
    setFieldError(messageInput, "");
    return true;
  }

  if (contactForm && fullNameInput && emailInput && messageInput) {
    fullNameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    messageInput.addEventListener("blur", validateMessage);

    fullNameInput.addEventListener("input", () => {
      if (fullNameInput.classList.contains("is-invalid")) validateName();
    });
    emailInput.addEventListener("input", () => {
      if (emailInput.classList.contains("is-invalid")) validateEmail();
    });
    messageInput.addEventListener("input", () => {
      if (messageInput.classList.contains("is-invalid")) validateMessage();
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (!isNameValid) {
        fullNameInput.focus();
        return;
      }
      if (!isEmailValid) {
        emailInput.focus();
        return;
      }
      if (!isMessageValid) {
        messageInput.focus();
        return;
      }

      const senderName = fullNameInput.value.trim();
      const chosenService = serviceSelect ? serviceSelect.value : "your inquiry";

      if (successSummary) {
        successSummary.textContent = `Thank you, ${senderName}. Your inquiry regarding ${chosenService} has been received. A member of the NOVARA team will review your message and follow up shortly.`;
      }

      contactForm.reset();
      [fullNameInput, emailInput, messageInput].forEach((field) => setFieldError(field, ""));

      contactForm.hidden = true;
      if (formSuccess) {
        formSuccess.hidden = false;
      }
    });
  }

  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      formSuccess.hidden = true;
      contactForm.hidden = false;
      if (fullNameInput) {
        fullNameInput.focus();
      }
    });
  }
})();
