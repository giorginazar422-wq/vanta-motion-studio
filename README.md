# VANTA — Cinematic Automotive Experience

A scroll-driven automotive concept site: seven films follow the scroll on Home, About, Collection,
Performance and Contact, with a member area (profile, favourites, viewing requests) and an admin page.

- Live preview: https://vanta-motion-studio.lovable.app
- Built with TanStack Start, React, Tailwind CSS, GSAP ScrollTrigger and Lovable Cloud (Postgres + Auth).

## Run locally

```sh
bun install
cp .env.example .env   # fill in the publishable backend values
bun run dev
bun run test
```

## GitHub Pages

The site builds into static files that work from a repository subpath, including refreshing a deep link.

1. Put the seven films in `media/` (they ship in the source ZIP; the Lovable repository serves them
   from its CDN instead): `atelier-long.mp4`, `aura-long.mp4`, `cockpit-long.mp4`, `noctis-long.mp4`,
   `racing-long.mp4`, `showroom-to-track-long.mp4`, `tunnel-long.mp4`. The build stops and lists any
   that are missing.
2. In the repository, open Settings → Secrets and variables → Actions → Variables and add
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID` and `VITE_API_BASE`
   (see `.env.example`). These are publishable values. Never add a service-role key or a password.
3. Settings → Pages → Source: GitHub Actions. Pushing to `main` runs `.github/workflows/pages.yml`.
4. Add `https://<user>.github.io/<repo>/account` and `https://<user>.github.io/<repo>/reset-password`
   to the backend's allowed sign-in redirect addresses, or the links in confirmation and
   password-reset emails will not return to the Pages site.

Build it yourself with `PAGES_BASE="/<repo>/" bun run build:pages`; the result is in `dist/pages`.

### How the static build reaches the backend

- Profiles, favourites, viewing requests and the admin page talk to the database straight from the
  browser. Row-level security decides everything: members see only their own rows, and only an account
  with the `admin` role in `user_roles` can read enquiries or change a request's status. That role is
  never set from the browser.
- Storing a contact message and emailing the owner need a private key, so those two steps run on the
  published Lovable app (`src/routes/api/public/`), which the static site calls through `VITE_API_BASE`.
  Publish the Lovable app before relying on them.
- On GitHub Pages members sign in with email and password. Google and Lovable sign-in are offered on
  the Lovable address only.

## Where things are

- `src/routes/` pages, `src/components/vanta/` shared pieces, `src/lib/vanta.api.ts` data access.
- `drizzle/migrations/` SQL migrations (tables, row-level security, roles).
- `scripts/build-pages.mjs` and `.github/workflows/pages.yml` GitHub Pages build and deployment.

Vehicles, specifications and films are generated concept material, not real inventory.
