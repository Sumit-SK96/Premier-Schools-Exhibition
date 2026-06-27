/* benefits-slider.js — instantiates carousel for benefit cards. */
import { createCarousel } from "./carousel.js";

const root = document.querySelector("[data-carousel='benefits']");
if (root) {
  createCarousel({
    root,
    trackSelector: ".must-visit__track",
    slideSelector: ".must-visit__track > .card--benefit",
    prevSelector: ".must-visit__controls .arrow-circle[data-dir='prev']",
    nextSelector: ".must-visit__controls .arrow-circle[data-dir='next']",
    dotsContainer: null,
    autoplay: false,
    visibleAt: { 0: 1, 640: 2, 1024: 4 },
    ariaLabel: "Reasons to visit the exhibition",
  });
}
