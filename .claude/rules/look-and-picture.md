---
paths:
  - "assets/css/main.css"
  - "assets/js/main.js"
  - "_includes/head.html"
  - "_includes/diagram-ship.html"
---

# The look and the picture (the same as sid.inthub.com.au)

- **The look:** Source Sans 3 only, one cobalt accent, hairlines, flat surfaces, no gradients, the Graphite dark theme (Sid's picks of 2026-11-18 and 2026-12-22).
- **Token names and values equal the main site's** (sid-inthub-profile `app/globals.css`): change them there first, then here. In dark, `--accent` is the cobalt as text and `--accent-fill` the cobalt behind white text; no one blue is readable both on a dark page and under white.
- **Contrast:** every text and background pair holds at least 4.5 : 1 in both themes (lowest on 2026-12-25, measured in the browser: 5.45 dark, the white label on the main button; 5.98 light, the grey source line on the tint). Measure again in the browser before changing a token.
- **Theme:** the light tokens are the base; dark applies when the system is dark unless the visitor picked light. The pick is `data-theme` on `<html>`, applied before first paint by the inline script in `_includes/head.html`: removing it brings the flash of the wrong theme back. The dark block is written twice in `main.css` (system, and the visitor's pick): keep the two equal.
- **The page reads the same with scripts off.** `assets/js/main.js` only shows the theme switch and forwards old links.
- **The picture.** `_includes/diagram-ship.html` is a copy of the main site's "how a change ships" picture, so both sites show one drawing. The source of truth is sid-inthub-profile `components/DiagramShip.tsx` and `DiagramKit.tsx`. Never edit the drawing here. When the component changes, copy the two `<svg>` elements from sid-inthub-profile `docs-local/profile-refresh/diagram-ship.html` (that repo's exported copy), replace this file whole, keep its comment and update the commit it names. The `.dg` rules in `main.css` are the main site's own, copied: change them there first.
