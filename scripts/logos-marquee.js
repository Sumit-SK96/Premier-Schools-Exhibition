// logos-marquee.js
document.querySelectorAll(".logos__row").forEach((row) => {
  // Clone children once to enable -50% translate loop.
  const items = Array.from(row.children);
  items.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    row.appendChild(clone);
  });
});
