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

The guestbook stores public entries in Cloudflare D1. Create a D1 database, replace
`REPLACE_WITH_D1_DATABASE_ID` in `wrangler.toml` with its ID, then apply the schema:

```sh
npx wrangler d1 create simon1g-guestbook
npx wrangler d1 migrations apply simon1g-guestbook --remote
```

Configure the `GUESTBOOK_DB` D1 binding in the Cloudflare Pages project to match
`wrangler.toml`. The guestbook includes a Turnstile widget placeholder; before
enabling it, add the site key, verify tokens server-side with Turnstile Siteverify,
store the secret as a Cloudflare secret, and update the Content Security Policy
for `challenges.cloudflare.com`.

Built by [simon1g](https://github.com/simon1g)
