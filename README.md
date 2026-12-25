# Nandi Torok — Portfolio

A responsive, bilingual (English/Hungarian) personal developer portfolio.

## Files

- `index.html` — complete website, styles and client-side interactions
- `manifest.webmanifest` — installable web-app metadata
- `sw.js` — service worker with basic offline caching and a push-event foundation

## Deploy with GitHub Pages

1. Open the repository `ceonandi/ceonandi.github.io`.
2. Upload all three files to the repository root (the top-level folder).
3. Commit the changes to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

The site should then be available at `https://ceonandi.github.io`.

## Editing

- Update text and translations in the `translations` object near the bottom of `index.html`.
- Add verified skills in the Skills section when ready.
- Update project descriptions and links in the Projects section.
- The language switch toggles English and Hungarian. The theme button toggles dark and light mode.

## Notifications status

DeXPlus notification subscriptions are **not implemented**. This package does not collect push subscriptions or send notifications.

The service worker contains only the browser-side foundation. Real push notifications still require:
- a backend endpoint to store and remove browser push subscriptions,
- VAPID public/private keys,
- server-side Web Push delivery,
- a consent-based subscribe/unsubscribe interface.

OneSignal is not used. A Cloudflare Worker and D1 database can be used for the backend later.
