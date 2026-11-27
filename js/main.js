/**
 * ============================================================================
 * INICIALIZACIÓN PRINCIPAL Y ANIMACIONES DE SCROLL — DEL PANA BARBER CLUB
 * ============================================================================
 */

(function bootstrapDelPana() {
  const applySiteConfig = () => {
    const config = window.DEL_PANA_CONFIG;
    if (!config) return;

    const { contact = {}, socials = {} } = config;

    if (contact.phoneDisplay) {
      const phoneEl = document.querySelector("[data-contact-phone]");
      if (phoneEl) {
        phoneEl.textContent = contact.phoneDisplay;
        phoneEl.classList.remove("placeholder-field");
        if (contact.phoneHref) {
          phoneEl.setAttribute("href", contact.phoneHref);
          phoneEl.removeAttribute("data-open-booking");
        }
      }
    }

    if (contact.location) {
      const locationEl = document.querySelector("[data-contact-location]");
      if (locationEl) {
        locationEl.textContent = contact.location;
        locationEl.classList.remove("placeholder-field");
      }
    }

    if (contact.email) {
      const emailEl = document.querySelector("[data-contact-email]");
      if (emailEl) {
        emailEl.textContent = contact.email;
        emailEl.setAttribute("href", `mailto:${contact.email}`);
        emailEl.classList.remove("placeholder-field");
      }
    }

    if (contact.hoursLine1 || contact.hoursLine2) {
      const hoursEl = document.querySelector("[data-contact-hours]");
      if (hoursEl) {
        hoursEl.innerHTML = "";
        if (contact.hoursLine1) {
          const p1 = document.createElement("p");
          p1.textContent = contact.hoursLine1;
          hoursEl.appendChild(p1);
        }
        if (contact.hoursLine2) {
          const p2 = document.createElement("p");
          p2.textContent = contact.hoursLine2;
          hoursEl.appendChild(p2);
        }
        hoursEl.classList.remove("placeholder-field");
      }
    }

    const socialMap = [
      ["instagram", "[data-social-instagram]"],
      ["tiktok", "[data-social-tiktok]"],
      ["youtube", "[data-social-youtube]"]
    ];

    let anySocialConfigured = false;
    socialMap.forEach(([key, selector]) => {
      const url = socials[key];
      const link = document.querySelector(selector);
      if (url && link) {
        link.setAttribute("href", url);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        anySocialConfigured = true;
      }
    });

    if (anySocialConfigured) {
      const hint = document.querySelector(".footer-social-hint");
      if (hint) hint.hidden = true;
    }
  };

  const initScrollReveal = () => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    if (!revealItems.length) return;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach((el) => observer.observe(el));
  };

  const initFooterYear = () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    applySiteConfig();
    initFooterYear();
    if (typeof window.initNavigation === "function") window.initNavigation();
    if (typeof window.initGalleryCarousel === "function") window.initGalleryCarousel();
    if (typeof window.initModals === "function") window.initModals();
    initScrollReveal();
  });
})();
