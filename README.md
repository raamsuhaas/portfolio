# Ram Suhas Parvathaneni — Personal Website

A fast, dependency-free personal site for **Ram Suhas Parvathaneni**, software engineer
across financial technology, life insurance and e-commerce.

Built as plain HTML, CSS and JavaScript — no build step, no framework, easy to host anywhere.

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Hero, what I do, selected work, about, contact |
| Portfolio | `portfolio.html` | Experience, skills, education and certifications (from LinkedIn) |
| Tools | `tools.html` | "Coming Soon" landing page for future developer tools |
| Play | `games.html` | Battleship — playable in an embedded frame, with a link to [raamsuhaas/battleship2](https://github.com/raamsuhaas/battleship2) |

## Preview locally

From the project root:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The embedded game auto-sizes its
iframe, which requires HTTP; opening the site with `file://` still works but the game frame
falls back to a fixed height.

## Deploy

The site is fully static, so it works on GitHub Pages, Netlify, Vercel or any static host.

For GitHub Pages:

1. Push this folder to a repository.
2. In **Settings → Pages**, choose the branch and the repository root as the folder.
3. Optionally add a `CNAME` file for a custom domain.

## Structure

```text
.
├── index.html
├── portfolio.html
├── tools.html
├── games.html
├── assets/
│   ├── css/site.css      # design system and page styles
│   ├── js/site.js        # navigation, reveal-on-scroll, console animation, iframe sizing
│   └── img/
│       ├── favicon.svg
│       └── profile.jpg   # portrait
├── play/
│   └── battleship/       # vendored game embedded on the Play page
│       ├── index.html
│       ├── styles.css
│       ├── game.js
│       └── README.md
└── Profile.pdf           # LinkedIn export (ignored by git — source only)
```

## Editing content

- **Profile details** live directly in `portfolio.html` (experience timeline, skills,
  education, certifications).
- **Contact email** appears in the header CTA and footers of every page.
- **Links** to LinkedIn and GitHub are in the footer and contact panel of each page.
- **Theme** tokens (colors, fonts, spacing) are all defined at the top of
  `assets/css/site.css`.

## Embedded game

The Play page loads Battleship from [`play/battleship/`](./play/battleship/) inside an
iframe, so the site header and navigation stay available. The files are vendored from
[raamsuhaas/battleship2](https://github.com/raamsuhaas/battleship2); see
[`play/battleship/README.md`](./play/battleship/README.md) for update steps. `site.js`
observes the game document and resizes the iframe to fit its content.

## Notes

- Fonts load from Google Fonts with system fallbacks; the site still works offline.
- The layout respects `prefers-reduced-motion` and is keyboard accessible.
- `Profile.pdf` is a personal LinkedIn export and is excluded from git via `.gitignore`.
