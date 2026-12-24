# Saltmarsh AI website

The public site for Saltmarsh AI, an AI services firm for businesses of all sizes, colleges, and universities. Live at https://saltmarshai.com once the domain is connected.

## How it's built

- Plain static pages in `public/`: `index.html` (home), `businesses.html`, `colleges.html`, `workshops.html`, `about.html`, and `book.html` (/book). Cloudflare serves each at its name without `.html`. They share `site.css`. No build step, no framework.
- The header and footer are copied into each page, so a nav change means editing every `.html` file.
- `/api/contact` (src/worker.js) sends the home and /book forms to the CRM. The /book form's extra answers (role, interest, how they heard) go at the top of the message.
- Fonts come from Google Fonts. The marsh scene in the header is drawn in the page with SVG and a short script.
- Hosted on Cloudflare as a Worker with static assets (`wrangler.jsonc`). Every push to `main` goes live in about a minute.
- Only the `public/` folder is published. Everything else in the repo stays private.

## Cloudflare settings

- Worker name: `saltmarshai` (must match `name` in `wrangler.jsonc`)
- Settings > Build: connected to this repo, branch `main`
- Build command: leave empty. Deploy command: `npx wrangler deploy`
- Settings > Domains & Routes: `saltmarshai.com` and `www.saltmarshai.com`

## Open items

- /book uses the contact form until a booking tool is chosen.
- Newsletter signup goes in the footer once the Substack exists.
- The enrollment case study stays anonymous until the client gives permission to name them.
