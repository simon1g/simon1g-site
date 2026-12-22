# simon's personal website

this website is my own passion project to showcase who i am

## features
- live music status through listenbrainz with album artwork
- interactive galleries of my pixel art, photography, and astrophotography
- GUESTBOOK! using cloudflare d1 and turnstile
- anonymous messaging using ngl
- ui sound effects and theme toggle (light/dark)
- bilingual support (english and polish)(broken half of the times)

## tech stack
- frontend: react 19, react router 7, vite 7, lucide icons, react-i18next
- styling: custom css with glassmorphism, css variables, and transitions
- serverless api: cloudflare pages (`/api/listenbrainz`, `/api/guestbook`)
- hosting: cloudflare

## send message setup

the anonymous messaging section uses the ngl.link widget, so theres no backend or api setup needed

## guestbook setup

the guestbook uses cloudflare d1 to store entries (`wrangler.toml` already points to `simon1g-guestbook`). if you're setting up a fresh db, create it, update `database_id` in `wrangler.toml`, and run the migrations:

```sh
npx wrangler d1 create simon1g-guestbook
npx wrangler d1 migrations apply simon1g-guestbook --remote
