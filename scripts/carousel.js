// carousel.js
import { prefersReducedMotion } from "./a11y.js";

export function createCarousel(config) {
  const root = config.root;
  if (!root) return null;

  const track = root.querySelector(config.trackSelector);
  if (!track) return null;

  const slideSelector = config.slideSelector || `${config.trackSelector} > *`;
  const slides = Array.from(root.querySelectorAll(slideSelector));
  if (!slides.length) return null;

  const prevBtn = config.prevSelector ? root.querySelector(config.prevSelector) : null;
  const nextBtn = config.nextSelector ? root.querySelector(config.nextSelector) : null;

  const dotsContainer =
    typeof config.dotsContainer === "string"
      ? root.querySelector(config.dotsContainer)
      : config.dotsContainer || null;

  const visibleAt = config.visibleAt || { 0: 1 };
  const ariaLabel = config.ariaLabel || "Carousel";
  const autoplayMs = config.autoplayMs || 5000;
  let autoplayEnabled = !!config.autoplay && !prefersReducedMotion();
  let autoplayTimer = null;

  // ARIA wiring
  root.setAttribute("role", "region");
  root.setAttribute("aria-roledescription", "carousel");
  root.setAttribute("aria-label", ariaLabel);

  // Live announcer
  let announcer = root.querySelector(".carousel__announcer");
  if (!announcer) {
    announcer = document.createElement("div");
    announcer.className = "carousel__announcer visually-hidden";
    announcer.setAttribute("aria-live", "polite");
    announcer.setAttribute("aria-atomic", "true");
    root.appendChild(announcer);
  }

  slides.forEach((slide, i) => {
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${i + 1} of ${slides.length}`);
  });

  // Determine number visible at current viewport
  const getVisibleCount = () => {
    const w = window.innerWidth;
    let count = 1;
    for (const bp of Object.keys(visibleAt)
      .map(Number)
      .sort((a, b) => a - b)) {
      if (w >= bp) count = visibleAt[bp];
    }
    return Math.min(count, slides.length);
  };

  // Build pagination dots based on number of "pages" (groups of visible)
  const buildDots = () => {
    if (!dotsContainer) return [];
    dotsContainer.innerHTML = "";
    const pages = Math.max(1, slides.length - getVisibleCount() + 1);
    const dots = [];
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1} of ${pages}`);
      dot.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(dot);
      dots.push(dot);
    }
    return dots;
  };

  let dots = buildDots();
  let currentIndex = 0;

  const updateInert = () => {
    const visible = getVisibleCount();
    slides.forEach((slide, i) => {
      const isVisible = i >= currentIndex && i < currentIndex + visible;
      if (isVisible) {
        slide.removeAttribute("inert");
        slide.removeAttribute("aria-hidden");
      } else {
        slide.setAttribute("inert", "");
        slide.setAttribute("aria-hidden", "true");
      }
    });
  };

  const updateDots = () => {
    dots.forEach((dot, i) => {
      if (i === currentIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };

  const updateArrows = () => {
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, slides.length - visible);
    if (prevBtn) prevBtn.disabled = currentIndex <= 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
  };

  const goTo = (i) => {
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, slides.length - visible);
    currentIndex = Math.max(0, Math.min(i, maxIndex));
    const target = slides[currentIndex];
    if (target) {
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
    updateInert();
    updateDots();
    updateArrows();
    announcer.textContent = `Showing slide ${currentIndex + 1} of ${slides.length}`;
  };

  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  if (prevBtn) {
    prevBtn.addEventListener("click", prev);
    if (!prevBtn.hasAttribute("aria-label")) prevBtn.setAttribute("aria-label", "Previous slide");
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", next);
    if (!nextBtn.hasAttribute("aria-label")) nextBtn.setAttribute("aria-label", "Next slide");
  }

  // Keyboard support when focus is inside the carousel
  root.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(slides.length - 1);
    }
  });

  // Keep currentIndex in sync if user scrolls/swipes manually
  let scrollTimer = null;
  track.addEventListener(
    "scroll",
    () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        // Find slide nearest to track's scrollLeft
        const positions = slides.map((s) => Math.abs(s.offsetLeft - track.offsetLeft - track.scrollLeft));
        const nearest = positions.indexOf(Math.min(...positions));
        if (nearest !== currentIndex && nearest >= 0) {
          currentIndex = nearest;
          updateInert();
          updateDots();
          updateArrows();
        }
      }, 100);
    },
    { passive: true }
  );

  // Resize handling — rebuild dots and clamp index
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      dots = buildDots();
      goTo(currentIndex);
    }, 150);
  });

  // Autoplay handling
  const startAutoplay = () => {
    if (!autoplayEnabled) return;
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, slides.length - visible);
      goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }, autoplayMs);
  };

  const stopAutoplay = () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  if (autoplayEnabled) {
    root.addEventListener("mouseenter", stopAutoplay);
    root.addEventListener("mouseleave", startAutoplay);
    root.addEventListener("focusin", stopAutoplay);
    root.addEventListener("focusout", startAutoplay);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });
    document.addEventListener("pse:pause-autoplay", stopAutoplay);
    startAutoplay();
  }

  // Initial state
  updateInert();
  updateDots();
  updateArrows();

  return { goTo, next, prev, stopAutoplay, startAutoplay };
}
