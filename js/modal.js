/**
 * ============================================================================
 * MODALES DE RESERVA, CONÓCENOS Y LIGHTBOX — DEL PANA BARBER CLUB
 * ============================================================================
 */

window.initModals = function initModals() {
  const config = window.DEL_PANA_CONFIG || {};
  const bookingModal = document.getElementById("booking-modal");
  const storyModal = document.getElementById("story-modal");
  const lightboxModal = document.getElementById("lightbox-modal");
  const bookingForm = document.getElementById("booking-form");
  const bookingServiceSelect = document.getElementById("booking-service");
  const bookingConfigNote = document.getElementById("booking-config-note");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");

  let lastFocusedElement = null;

  const openModal = (modal) => {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");

    const closeBtn = modal.querySelector(".modal-close");
    window.setTimeout(() => closeBtn?.focus(), 60);
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  const closeAllModals = () => {
    [bookingModal, storyModal, lightboxModal].forEach((m) => {
      if (m?.classList.contains("is-open")) {
        closeModal(m);
      }
    });
  };

  document.querySelectorAll("[data-close-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const parentModal = trigger.closest(".modal");
      closeModal(parentModal);
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });

  // 1. Botón "Conócenos" en sección Nosotros
  const openStoryBtn = document.getElementById("open-story-modal");
  if (openStoryBtn && storyModal) {
    openStoryBtn.addEventListener("click", () => openModal(storyModal));
  }

  // 2. Apertura del flujo de Reserva desde botones de cita y tarjetas de servicio
  const hasExternalUrl = Boolean(config.bookingUrl && config.bookingUrl.trim());
  const ctaBookingBtn = document.getElementById("cta-booking-btn");

  if (ctaBookingBtn && hasExternalUrl && config.directExternalBooking) {
    ctaBookingBtn.setAttribute("href", config.bookingUrl.trim());
    ctaBookingBtn.setAttribute("target", "_blank");
    ctaBookingBtn.setAttribute("rel", "noopener noreferrer");
  } else {
    document.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        if (bookingConfigNote) {
          bookingConfigNote.hidden = true;
        }
        openModal(bookingModal);
      });
    });
  }

  // Selección directa desde cada tarjeta de servicio
  document.querySelectorAll("[data-service-select]").forEach((card) => {
    const activateCard = () => {
      const serviceName = card.getAttribute("data-service-select");
      if (bookingServiceSelect && serviceName) {
        bookingServiceSelect.value = serviceName;
      }
      if (bookingConfigNote) {
        bookingConfigNote.hidden = true;
      }
      openModal(bookingModal);
    };

    card.addEventListener("click", activateCard);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateCard();
      }
    });
  });

  // 3. Procesamiento del formulario de reserva (WhatsApp / URL externa / Vista previa)
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const service = document.getElementById("booking-service")?.value || "Corte personalizado";
      const clientName = document.getElementById("booking-name")?.value.trim() || "";
      const preference = document.getElementById("booking-preference")?.value || "En la tarde";

      const greetingName = clientName ? `, soy ${clientName}` : "";
      const message = `¡Hola, equipo de Del Pana Barber Club!${greetingName}. Me gustaría agendar una cita para *${service}* (${preference}).`;

      const cleanPhone = (config.whatsappNumber || "").replace(/\D/g, "");
      if (cleanPhone) {
        const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
        closeModal(bookingModal);
        return;
      }

      if (hasExternalUrl) {
        window.open(config.bookingUrl.trim(), "_blank", "noopener,noreferrer");
        closeModal(bookingModal);
        return;
      }

      if (bookingConfigNote) {
        bookingConfigNote.hidden = false;
        bookingConfigNote.innerHTML =
          `<strong>Solicitud lista:</strong> «${message}»<br>` +
          `<span>Configura tu número de WhatsApp o enlace de reservas en <code>js/config.js</code> para redirigir automáticamente a tus clientes.</span>`;
      }
    });
  }

  // 4. Lightbox en las tarjetas de la Galería
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-lightbox-src");
      const caption = card.getAttribute("data-lightbox-caption") || "";
      const imgEl = card.querySelector("img");
      if (!src || !lightboxModal || !lightboxImage) return;

      lightboxImage.src = src;
      lightboxImage.alt = imgEl?.alt || caption;
      if (lightboxCaption) {
        lightboxCaption.textContent = caption;
      }
      openModal(lightboxModal);
    });
  });
};
