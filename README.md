# Saltmarsh AI website

The public site for Saltmarsh AI, a technology and AI consultancy for growing businesses (50 to 500 people) and colleges. Live at https://saltmarshai.com once the domain is connected.

## How it's built

- One static page: `public/index.html`. No build step, no framework, no server.
- Fonts come from Google Fonts. The marsh scene in the header is drawn in the page with SVG and a short script.
- Hosted on Cloudflare as a Worker with static assets (`wrangler.jsonc`). Every push to `main` goes live in about a minute.
- Only the `public/` folder is published. Everything else in the repo stays private.

## Cloudflare settings

- Worker name: `saltmarshai` (must match `name` in `wrangler.jsonc`)
- Settings > Build: connected to this repo, branch `main`
- Build command: leave empty. Deploy command: `npx wrangler deploy`
- Settings > Domains & Routes: `saltmarshai.com` and `www.saltmarshai.com`

## Hidden preview pages

- `/workshops` and `/book` are live but not linked from the home page, and carry a `noindex` tag so search engines skip them. They're for Matt's review before launch.
- To launch: remove the `robots` meta tag from both pages and merge the `claude/education-launch-links` branch, which adds the menu and links on the home page.

## Open items

- Contact button uses Matt's personal email for now. Swap in the Saltmarsh address once Microsoft 365 is set up.
- The enrollment case study stays anonymous until the client gives permission to name them.
