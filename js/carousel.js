/**
 * ============================================================================
 * CARRUSEL INTERACTIVO DE GALERÍA — DEL PANA BARBER CLUB
 * ============================================================================
 */

window.initGalleryCarousel = function initGalleryCarousel() {
  const track = document.getElementById("carousel-track");
  const viewport = document.getElementById("carousel-viewport");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsContainer = document.getElementById("carousel-dots");

  if (!track || !viewport || !prevBtn || !nextBtn || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll(".gallery-card"));
  if (!cards.length) return;

  let currentIndex = 0;
  let cardsPerView = 5;
  let maxStartIndex = 0;
  let pointerStartX = 0;
  let pointerDeltaX = 0;
  let isDragging = false;
  let didSwipe = false;

  const readCardsPerView = () => {
    const raw = getComputedStyle(track).getPropertyValue("--cards-per-view").trim();
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  };

  const renderDots = () => {
    const totalStops = maxStartIndex + 1;
    dotsContainer.innerHTML = "";

    for (let i = 0; i < totalStops; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot${i === currentIndex ? " is-active" : ""}`;
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", i === currentIndex ? "true" : "false");
      dot.setAttribute("aria-label", `Ir al grupo ${i + 1} de ${totalStops}`);
      dot.addEventListener("click", () => {
        goTo(i);
      });
      dotsContainer.appendChild(dot);
    }
  };

  const updateTrackPosition = () => {
    const firstCard = cards[0];
    if (!firstCard) return;

    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    const stepWidth = firstCard.getBoundingClientRect().width + gap;
    const offset = currentIndex * stepWidth;

    track.style.transform = `translate3d(${-offset}px, 0, 0)`;

    const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));
    dots.forEach((dot, idx) => {
      const active = idx === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  };

  const recalculate = () => {
    cardsPerView = readCardsPerView();
    maxStartIndex = Math.max(0, cards.length - cardsPerView);
    if (currentIndex > maxStartIndex) {
      currentIndex = maxStartIndex;
    }
    renderDots();
    updateTrackPosition();
  };

  const goTo = (targetIndex) => {
    if (maxStartIndex === 0) {
      currentIndex = 0;
    } else if (targetIndex < 0) {
      currentIndex = maxStartIndex;
    } else if (targetIndex > maxStartIndex) {
      currentIndex = 0;
    } else {
      currentIndex = targetIndex;
    }
    updateTrackPosition();
  };

  prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
  nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

  // Navegación con teclado dentro del carrusel
  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(currentIndex + 1);
    }
  });

  // Soporte táctil para deslizar en móviles y tablets
  viewport.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      pointerStartX = event.touches[0].clientX;
      pointerDeltaX = 0;
      isDragging = true;
      didSwipe = false;
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchmove",
    (event) => {
      if (!isDragging || event.touches.length !== 1) return;
      pointerDeltaX = event.touches[0].clientX - pointerStartX;
      if (Math.abs(pointerDeltaX) > 14) {
        didSwipe = true;
      }
    },
    { passive: true }
  );

  viewport.addEventListener("touchend", () => {
    if (!isDragging) return;
    isDragging = false;
    if (Math.abs(pointerDeltaX) > 42) {
      if (pointerDeltaX < 0) {
        goTo(currentIndex + 1);
      } else {
        goTo(currentIndex - 1);
      }
    }
  });

  // Exponer flag para evitar abrir el lightbox al terminar un gesto swipe
  viewport.dataset.swiped = "false";
  viewport.addEventListener(
    "click",
    (event) => {
      if (didSwipe) {
        event.stopPropagation();
        didSwipe = false;
      }
    },
    true
  );

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(recalculate, 100);
  });

  recalculate();
};
