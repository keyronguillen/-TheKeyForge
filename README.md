# The «Key» Forge — DevOps Portfolio

Personal portfolio for **Keyron Guillén Porras** — DevOps Architect. Built for UpWork /
LinkedIn outreach and solo-sponsorship / consulting lead capture.

Plain **HTML + CSS + JS**, no build step. Just open `index.html` or serve the folder.

## Sections
- **Landing (Hero)** — name, role, tagline + at-a-glance card
- **Experience** — timeline built from the resume (KPMG, IBM, Promerica, GBS, Babel) + education & certs
- **Services** — organized by the problem they solve; no prices published
- **Certifications** — cards from [`data/certifications.json`](data/certifications.json). Add an entry there; it shows only with `"status": "earned"` and an `https` link in `url`. Dates are `YYYY-MM-DD`; `expires` and `image` are optional
- **Clients** — *placeholder / TBD* (logos + case studies later)
- **About Me** — contact, live time zones, WhatsApp contact form
- **Blog** — hidden future community section (in markup, `hidden-feature` class)

## Features
- **Two colour themes** (`forge-dark` ⇄ `creme-light`) toggled from the header, remembered in `localStorage`
- **Two languages**: English in `/` (`index.html`), Spanish in `/es/` (`es/index.html`). Any text change goes in both files
- **Self-hosted fonts** (Inter, Sora) in `assets/fonts/`; no third-party requests
- **Live time zones**: Costa Rica, US (New York), Malta
- **GDPR**: privacy modal, no cookies; contact form stores nothing — it opens WhatsApp
- **WhatsApp contact form** → `wa.me/35677012748` with the message pre-filled
- **Hidden admin login** (footer `·`) — placeholder for a future client-management system

## Configure
- WhatsApp number: `WHATSAPP_NUMBER` in [`js/main.js`](js/main.js)
- Colours: CSS variables per theme at the top of [`css/styles.css`](css/styles.css)
- Unhide the blog: remove `hidden-feature` from the nav link and `<section id="blog">`

## Run
```bash
# any static server, e.g.
npx --yes serve .
# or
python -m http.server 5500
```

## TODO (next chats)
- [ ] Define Services content & packages
- [ ] Add Clients logos / case studies
- [ ] Publish resume as Markdown and link it
- [ ] Wire contact form to AI chatbot + enterprise email/domain
- [ ] Build the private admin / client-management system behind the hidden login
