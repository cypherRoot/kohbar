# Kohbar — Saloni & Shreyansh

A scroll-driven wedding invitation that walks guests through a living Madhubani painting:
the palace gateway, Tilak, Sangeet & Mehndi, Haldi-Matkor and the seven pheras of the Vivah.
Built with Three.js (custom ink-on-paper shader), GSAP + ScrollTrigger and Lenis — no build step.

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Edit names, dates and venues

Everything guests read comes from the `CONFIG` block near the top of the `<script type="module">`
in `index.html`: names (English + Hindi), parents, each ceremony's date/time, venue, address and
Google Maps link, and the countdown date (`weddingISO`).

The Vivah muhurat time isn't set yet — update `CONFIG.events.shadi.when` and `weddingISO` once it is.

Each ceremony card has a playful line describing what the couple asks of guests. Edit them in the
`CONFIG.events.<name>.ask` lines right under `CONFIG.events`; delete a line to hide that box.

The journey length lives in the `CH` list (`vh` per chapter). Smaller numbers = less scrolling.

## Link preview (WhatsApp etc.)

The `<head>` has title/description tags already. For a picture in the preview, put a 1200×630
`share.jpg` next to `index.html`, then uncomment the `og:image` line and give it the full URL
(e.g. `https://your-site.example/share.jpg`). Relative paths don't work for previews.

## If 3D isn't available

On devices without WebGL, or if the CDN scripts fail to load, the page switches to a plain,
readable version of the invitation (class `fallback` on `<html>`), so the RSVP still works.

## Personal links for guests

Add the guest's name after `#` and the invite greets them by name and pre-fills their RSVP:

```
https://your-site.example/#Suraj-Singh
```

## Collect RSVPs in a Google Sheet

1. Follow the steps at the top of `rsvp-apps-script.gs`.
2. Paste the web-app URL into `CONFIG.rsvpEndpoint`.

Until that URL is set, the form shows a thank-you message but stores nothing.
If you deployed an older copy of the script, paste the new one and choose Deploy → Manage
deployments → Edit → New version: the invite now waits for the sheet to confirm each reply.

## Deploy

Any static host works. For GitHub Pages: push this folder, then Settings → Pages → deploy from the
`main` branch root.
