/* schools-slider.js — instantiates carousel for school cards. */
import { createCarousel } from "./carousel.js";

const root = document.querySelector("[data-carousel='schools']");
if (root) {
  createCarousel({
    root,
    trackSelector: ".schools__track",
    slideSelector: ".schools__track > .card--school",
    prevSelector: ".schools__controls .arrow-circle[data-dir='prev']",
    nextSelector: ".schools__controls .arrow-circle[data-dir='next']",
    dotsContainer: ".schools__controls .dots",
    autoplay: false,
    visibleAt: { 0: 1, 640: 2, 1024: 4 },
    ariaLabel: "School cards",
  });
}
