# CC-Canto mirror (unofficial)

GitHub Pages mirror of [https://cantonese.org/](https://cantonese.org/) — “CC-Canto - A Cantonese dictionary for everyone”, fetched 2026-12-30T04:38:50Z.

This is an unofficial snapshot for reference/reading. The original site and data belong to Pleco / the CC-Canto & CC-CEDICT projects (see the About page in this mirror). Live dictionary search still runs on the original server.

## What is mirrored

- `index.html` — homepage exactly as fetched (plus the asset/link rewrites below)
- `about.html`, `download.html` — the two pages linked from the homepage navigation
- `assets/cantonese.css`, `assets/populatesearchoptions.js` — the site's own CSS/JS
- `assets/vendor/` — Bootstrap 3.3.5, Font Awesome 4.4.0, jQuery 1.11.3, js-cookie 2.2.1, html5shiv, respond.js, localized so the page renders under a github.io subpath (the original oss.maxcdn.com html5shiv/respond URLs now return a “Hello World” placeholder, so live jsDelivr copies — html5shiv 3.7.3, Respond.js 1.4.2 — were localized instead; both only ever ran in old-IE conditional comments)
- `assets/fonts/` — glyphicons + Font Awesome webfonts referenced by those CSS files (`../fonts/`)
- `cccanto-170202.zip`, `cccedict-canto-readings-150923.zip` — the two database downloads linked from `download.html`, localized

## Rewrites (only these)

- CDN/site asset URLs -> relative `assets/...`
- `href="/"` -> `href="index.html"`; `about.html`/`download.html` kept relative
- PHP forms: `search.php` / `generalfeedback.php` -> `https://cantonese.org/search.php` / `https://cantonese.org/generalfeedback.php` (GitHub Pages cannot run PHP; the inline feedback `$.post` was rewritten the same way and may be CORS-blocked from this origin)
- External links (Pleco, app stores, forums, mailto, licences) preserved verbatim

See `mirror-meta.json` for fetch time and the full download list. No dictionary data was scraped beyond the pages above.
