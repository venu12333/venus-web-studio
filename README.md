# veenus web studio

Portfolio and lead-generation site for a freelance web developer who builds websites for
doctors, real estate, restaurants and local businesses. It includes three working demo sites.

- **Frontend:** React 19 + Vite + Tailwind CSS v4 + React Router (`client/`)
- **Backend:** Node + Express contact API that emails leads with Resend (`server/`)
- **Hosting:** Render free plan (static site + web service), defined in `render.yaml`

## Pages

| Path | What it is |
|---|---|
| `/` | Portfolio: hero, services, work, why me, process, pricing, FAQ, contact form |
| `/demo/clinic` | Demo clinic site: services, doctors, timings, appointment form, map |
| `/demo/real-estate` | Demo real-estate site: listings with type/location/budget filters, site-visit form |
| `/demo/restaurant` | Demo restaurant: tabbed menu, cart → WhatsApp order, table booking |

## Edit your details

Everything (name, phone, WhatsApp, email, prices, projects) lives in **`client/src/data/site.js`**.
Fill in the `TODO` fields before going live.

## Run locally

```bash
npm run install:all
npm run dev:server     # API on http://localhost:5001
npm run dev:client     # site on http://localhost:5173 (in a second terminal)
```

Without a `RESEND_API_KEY`, contact-form leads are printed in the server terminal.
To get real emails: `cp server/.env.example server/.env` and fill it in.

## Deploy to Render (free)

1. Push this repo to GitHub.
2. Render dashboard → **New → Blueprint** → pick the repo. It creates both services from `render.yaml`.
3. Fill in the environment variables Render asks for:
   - `venus-web-studio-api`: `ALLOWED_ORIGINS` is set in render.yaml (the site is `https://veenuswebstudio.onrender.com`),
     `RESEND_API_KEY`, `LEAD_TO_EMAIL` (your email).
   - `veenuswebstudio`: `VITE_API_URL` is set in render.yaml (`https://venus-web-studio-api.onrender.com`).
4. After setting `VITE_API_URL`, redeploy the static site (Vite bakes it in at build time).

**Free plan notes:** the static site is always on. The API sleeps after ~15 min idle and takes
~50 s to wake. The site pings `/api/health` on page load so it's usually awake by the time someone
submits the form. Render's free plan blocks SMTP, so email goes through Resend's HTTP API
(free: 100 emails/day). With Resend's test sender (`onboarding@resend.dev`) you can only email your
own Resend account address; verify your own domain to send from it.

## Link preview image

`client/public/og-image.jpg` (1200×630) is the picture WhatsApp, Instagram and Facebook show when
the link is shared. Its URL in `client/index.html` (`og:image`, `og:url`) must be the full live
address. Update both if Render gives a different URL or you add a custom domain.

## Custom domain (optional)

Buy a `.com`/`.in` domain, then in Render → static site → Settings → Custom Domains, add it and
create the DNS records it shows. SSL is automatic. Add the new domain to `ALLOWED_ORIGINS`.
