// hero-photos.js
import { prefersReducedMotion } from "./a11y.js";

const tracks = Array.from(document.querySelectorAll(".hero__col-track"));
if (tracks.length) {
  const setState = (state) => {
    tracks.forEach((t) => (t.style.animationPlayState = state));
  };

  if (prefersReducedMotion()) setState("paused");

  document.addEventListener("visibilitychange", () => {
    setState(document.hidden ? "paused" : "running");
  });

  document.addEventListener("pse:pause-autoplay", () => setState("paused"));
}
