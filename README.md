# Premier Schools Exhibition — Landing Page

Static landing page for the Premier Schools Exhibition (Gurugram).
Built with semantic HTML5, custom CSS, and vanilla JS — no frameworks, no build step.

## Run

Open `index.html` directly in a browser, or serve the folder:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html
styles/   tokens, base, layout, components, sections
scripts/  nav, form, hero-photos, logos-marquee, carousel + two slider instances, a11y
assets/   logo, wreath SVG, placeholder photos
```

## Notes

- All photos in `assets/placeholders/` are stand-ins; swap with final imagery.
- Sliders are keyboard accessible (arrow buttons are real `<button>`s, focusable).
- Honors `prefers-reduced-motion`: hero marquee and logo strip pause.
- Form has a visible `<noscript>` fallback with a phone contact.
- Tested in current Chrome, Firefox, and Safari.
# Premier-Schools-Exhibition
