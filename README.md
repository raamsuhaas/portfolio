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

## Deploy (GitHub Pages + custom domain)

**Live:** https://ramsuhas.com (HTTPS enforced, Let's Encrypt certificate, auto-renewing)

Served by GitHub Pages from `main`:

- `CNAME` pins the custom domain to `ramsuhas.com`.
- `.nojekyll` disables Jekyll so `_headers` and other underscore paths are published as-is.
- `404.html` is used automatically for unknown paths.
- **Enforce HTTPS** is enabled, and `http://` plus `https://www.` both 301 to the apex.
- The domain is **verified** for the account (`_github-pages-challenge-raamsuhaas` TXT record),
  which prevents anyone else from claiming `ramsuhas.com` on GitHub Pages. Keep that TXT
  record in DNS so the verification stays in place.

To move to another static host, upload the repository contents as-is. Netlify and
Cloudflare Pages additionally apply `_headers`.

### DNS records (GoDaddy)

Point the apex domain at GitHub Pages and redirect `www`:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `raamsuhaas.github.io` |

Remove any GoDaddy forwarding, parking or "Website Builder" records first. TLS is issued
automatically once DNS resolves; keep **Enforce HTTPS** enabled in the repository's Pages
settings.

## Security

- **No third-party requests.** Fonts are self-hosted in `assets/fonts/`; there are no CDN,
  analytics or tracker calls.
- **Strict Content Security Policy** on every page via `<meta>`: `default-src 'self'`, no
  inline scripts or styles, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`.
  Scripts live in `assets/js/`, and the pre-paint theme script is a separate file
  (`prepaint.js`) so no inline code is needed. `upgrade-insecure-requests` is intentionally
  omitted: GitHub Pages serves plain HTTP until a domain certificate is issued, and the
  directive would make every asset request fail during that window. HTTPS is enforced at the
  host instead, and `_headers` adds HSTS on hosts that support response headers.
- **Referrer policy** `strict-origin-when-cross-origin`.
- **External links** use `rel="noopener noreferrer"`.
- **No secrets in the repo.** The LinkedIn export (`Profile.pdf`) and the original photo are
  gitignored and were never committed; only the web-optimized `profile.jpg` is published.
- **Disclosure policy** at `/.well-known/security.txt`.

### GitHub Pages limitation

GitHub Pages cannot send custom HTTP response headers, so `Strict-Transport-Security`,
`X-Frame-Options`, `X-Content-Type-Options` and `Permissions-Policy` cannot be set there.
The [`_headers`](./_headers) file applies them automatically if the site is served by
Netlify or Cloudflare Pages, and `upgrade-insecure-requests` keeps subresources on HTTPS.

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
├── assets/fonts/         # self-hosted Inter, Space Grotesk, JetBrains Mono
├── play/
│   └── battleship/       # vendored game embedded on the Play page
│       ├── index.html
│       ├── styles.css
│       ├── game.js
│       └── README.md
├── 404.html
├── CNAME                 # ramsuhas.com
├── _headers              # security headers for header-capable hosts
├── robots.txt
├── sitemap.xml
└── Profile.pdf           # LinkedIn export (ignored by git — source only)
```

## Editing content

- **Profile details** live directly in `portfolio.html` (experience timeline, skills,
  education, certifications).
- **Contact email** appears in the header CTA and footers of every page.
- **Links** to LinkedIn and GitHub are in the footer and contact panel of each page.
- **Theme** tokens (colors, fonts, spacing) are all defined at the top of
  `assets/css/site.css`.

## Appearance and accessibility

The header has a small accessibility cluster in the top-right corner:

- **Theme switch** — toggles light and dark. The choice is saved in `localStorage`
  (`ram-theme`). With no saved choice, the site follows the operating system preference
  and keeps following it if the OS changes.
- **Text size** — Small (93.75%), Medium (100%) and Large (118.75%). The choice is saved in
  `localStorage` (`ram-font-size`). On narrow screens the control moves into the menu panel.

Typography uses `rem` units, so text-size changes scale every label, heading and card.
A tiny inline script in each page's `<head>` applies the saved theme and size before paint
to avoid a flash of the wrong theme. Controls are keyboard operable: the theme button works
with Enter/Space, and the text-size group supports arrow keys with a roving tabindex.

## Embedded game

The Play page loads Battleship from [`play/battleship/`](./play/battleship/) inside an
iframe, so the site header and navigation stay available. The files are vendored from
[raamsuhaas/battleship2](https://github.com/raamsuhaas/battleship2); see
[`play/battleship/README.md`](./play/battleship/README.md) for update steps. `site.js`
observes the game document and resizes the iframe to fit its content.

## Notes

- Fonts are self-hosted, so the site renders identically offline and online.
- The layout respects `prefers-reduced-motion` and is keyboard accessible.
- `Profile.pdf` is a personal LinkedIn export and is excluded from git via `.gitignore`.
