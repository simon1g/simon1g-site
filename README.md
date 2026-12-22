# simon's personal website

this website is my own passion project to showcase who i am

## Features
- live music status through ListenBrainz with album artwork
- interactive galleries of my pixel art, photography, and astrophotography
- anonymous messaging using ngl
- ui sound effects and theme toggle (light/dark)
- bilingual support (english and polish)

## Tech Stack
- Frontend: React 19, React Router 7, Vite 7, Lucide Icons, react-i18next
- Styling: Custom CSS with Glassmorphism, CSS Variables and Transitions
- Serverless API: Cloudflare Pages Functions (/api/listenbrainz, /api/guestbook)
- Hosting and CI/CD: Cloudflare Pages

## Guestbook deployment

The guestbook stores public entries in Cloudflare D1 (`wrangler.toml` already points
to `simon1g-guestbook`). To set up a fresh D1 database, create it, update
`database_id` in `wrangler.toml`, and apply the schema:

```sh
npx wrangler d1 create simon1g-guestbook
npx wrangler d1 migrations apply simon1g-guestbook --remote
```

Configure the `GUESTBOOK_DB` D1 binding in the Cloudflare Pages project to match
`wrangler.toml`. Create a Turnstile widget for the site, then configure:

- `TURNSTILE_SITE_KEY` as a non-secret variable in `wrangler.toml` (the site key
  is public). The guestbook also accepts `VITE_TURNSTILE_SITE_KEY` if it is
  already configured as a Cloudflare secret.
- `TURNSTILE_SECRET_KEY` as a Cloudflare Pages secret (never expose this value
  in client code or commit it to the repository).
- Optional: `GUESTBOOK_IP_HASH_SECRET` as a Cloudflare Pages secret for HMAC-SHA256
  rate-limit IP hashing (if omitted, `TURNSTILE_SECRET_KEY` is used).

For local development, set `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in
`.dev.vars`. Use Turnstile test keys for local testing. The guestbook reads the
public site key from the API and validates tokens with Turnstile Siteverify
(including `hostname` and `action: "guestbook"`) before storing entries. Note
that some Cloudflare dummy test keys may return a different hostname/action than
production.

Built by [simon1g](https://github.com/simon1g)
