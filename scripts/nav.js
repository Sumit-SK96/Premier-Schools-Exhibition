// nav.js
const header = document.querySelector(".site-header");
const SCROLL_THRESHOLD = 60;

if (header) {
  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add("site-header--scrolled");
    } else {
      header.classList.remove("site-header--scrolled");
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
