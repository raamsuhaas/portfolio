# Battleship (vendored for the portfolio site)

This folder is a copy of the Battleship game so it can be embedded on the Play page
with the portfolio navigation intact.

**Source:** https://github.com/raamsuhaas/battleship2 (branch `main`)

## Files

- `index.html` — game page
- `styles.css` — game styles
- `game.js` — game logic

## Updating

Copy the latest `index.html`, `styles.css` and `game.js` from the source repository into
this folder, keeping the same filenames. The game is served from the same origin as the
portfolio, which lets `assets/js/site.js` read the document height and size the iframe
automatically. If you open the site with `file://`, cross-origin restrictions prevent the
auto-sizing; serve the folder over HTTP (see the root README) instead.

The full-screen link on the Play page points at `play/battleship/index.html`.
