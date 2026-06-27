// a11y.js
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const applyMotionPreference = (matches) => {
  document.documentElement.classList.toggle("reduced-motion", matches);
};

applyMotionPreference(motionQuery.matches);
motionQuery.addEventListener("change", (e) => applyMotionPreference(e.matches));

// Skip link
const skip = document.querySelector(".skip-link");
const main = document.getElementById("main");
if (skip && main) {
  skip.addEventListener("click", (e) => {
    e.preventDefault();
    main.setAttribute("tabindex", "-1");
    main.focus({ preventScroll: false });
  });
}

// Escape key — broadcast a "pse:pause-autoplay" event for carousels.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.dispatchEvent(new CustomEvent("pse:pause-autoplay"));
  }
});

export const prefersReducedMotion = () => motionQuery.matches;
