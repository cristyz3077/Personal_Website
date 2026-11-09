# My little corner

A cozy desktop portfolio using your twilight desk artwork. The website is in `dist/`; no build or installation is required. Open `dist/index.html` in your browser to view it.

## Personalize

- Edit the `pages` object in `dist/app.js` to add your biography, projects, resume, and contact details. The current personal content is explicitly placeholder text.
- Edit the welcome message and sticky note in `dist/index.html`.
- Adjust colors, placement, and responsive styles in `dist/styles.css`.
- The supplied background is copied to `dist/assets/twilight-desk.png`.

Features: keyboard-accessible desktop icons, a taskbar File Explorer with folder navigation and search, modal app windows, minimize/restore, Start menu search, local time, a small command terminal, and a shutdown/restart screen. The layout adapts for phones and honors reduced-motion preferences. Google Fonts are optional; system font fallbacks work offline.

## Little Journeys photo albums

Open **Travel With Me** on the desktop to enter Little Journeys. Choose from New York City, Boston, Orlando, Miami, Bahamas, London, and Finland. New York City opens a local adventure invitation; other destinations have a ticket departing from New York City and a Travel button to start the short ride (or skip straight to the album). Click a postcard to enlarge it; use the arrows or keyboard left/right to browse and Escape to close.

Edit `journeyDestinations` in `dist/journeys.js` to add cities and photos. Each destination has `id`, `name`, `code`, `color`, and a `photos` array. Each photo uses `src`, `caption`, `alt`, and `sample`. Put personal images in `dist/assets/photos/`, set `src` to their relative path, and set `sample: false`. The sample notice disappears automatically when all sample photos are replaced. Boston contains six personal photographs stored locally. The other six albums have no placeholder photos and display Under construction.

The scenery is lightweight SVG/CSS, with reduced-motion support. Styling lives in `dist/journeys.css`. Keep the matching files and image assets in `docs/` synchronized if using that copy for hosting.

### Painted forest and animation

The main woodland is an original generated painting inspired by the supplied forest video. The optimized `assets/little-journeys-painted-forest.webp` is 320 KB and ships locally in both `dist` and `docs`. Four alternating mirrored panels form a continuous forest strip. The backdrop scrolls slowly; separate distant silhouettes, rails, and foreground ferns scroll at different speeds around the anchored train. Fireflies, leaves, mist, warm windows, and a small headlamp provide atmosphere. Reduced-motion preferences disable animations. The existing ticket, short ride, skip, and photo album interactions remain.

The spacious travel window shows a woodland-path landing page and a photo grid without nested scrolling. Night mode uses dedicated moonlit artwork, fireflies, and drifting mist. Moving train scenery has no lettering to avoid mirrored words.

Artwork was generated with the built-in Imagegen tool. Prompts and references are documented in `journeys-artwork.md` and `woodland-artwork.md`.
