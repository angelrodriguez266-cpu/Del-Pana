/**
 * ============================================================================
 * NAVEGACIÓN, HEADER STICKY Y MENÚ RESPONSIVE — DEL PANA BARBER CLUB
 * ============================================================================
 */

window.initNavigation = function initNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const closeTriggers = document.querySelectorAll("[data-close-drawer]");
  const desktopLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const mobileLinks = Array.from(document.querySelectorAll("[data-mobile-link]"));

  // 1. Transición discreta del Header al desplazarse
  const updateHeaderState = () => {
    if (!header) return;
    if (window.scrollY > 28) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // 2. Menú móvil accesible
  const openDrawer = () => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Cerrar menú de navegación");
    document.body.classList.add("is-locked");
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
    document.body.classList.remove("is-locked");
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener("click", closeDrawer);
  }

  closeTriggers.forEach((el) => el.addEventListener("click", closeDrawer));

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeDrawer();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      closeDrawer();
      menuToggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992 && mobileDrawer?.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // 3. Resaltado automático de la sección activa en el menú
  const trackedIds = ["inicio", "nosotros", "servicios", "galeria", "contacto"];
  const trackedSections = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActiveNav = (activeId) => {
    const targetHash = `#${activeId}`;
    desktopLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === targetHash);
    });
    mobileLinks.forEach((link) => {
      if (link.classList.contains("mobile-nav-link")) {
        link.classList.toggle("is-active", link.getAttribute("href") === targetHash);
      }
    });
  };

  const updateActiveSection = () => {
    const scrollMarker = window.scrollY + window.innerHeight * 0.34;
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

    if (nearBottom) {
      setActiveNav("contacto");
      return;
    }

    let currentId = "inicio";
    for (const section of trackedSections) {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    }
    setActiveNav(currentId);
  };

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  updateActiveSection();
};
