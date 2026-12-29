# Mateo Gonzales portfolio

A portfolio shaped like a hardcover book: open the cover, turn pages, jump around with the sticky-note tabs.

- **Live site:** https://studiosmgr.com (hosted on GitHub Pages; the old goalie3119.github.io/mateo-portfolio link forwards here)
- **Edit content:** https://mateogonzales.sanity.studio (log in, change text or pictures, press **Publish**)

## How it fits together

| Part | Where | What it does |
| --- | --- | --- |
| `index.html` | GitHub Pages (studiosmgr.com) | The whole site: layout, page turns, contact form, full-screen image viewer. On load it fetches the published content from Sanity and fills the pages in. Anything left empty in Sanity falls back to the text already in this file. |
| `studio/` | sanity.studio | The editing app. One "Portfolio" document with a tab per section of the book. |
| Sanity project `1qkr7z72` | sanity.io | Stores the content and pictures, and resizes images for the page. |
| studiosmgr.com | Vercel (registrar + DNS) | Mateo's domain. DNS points at GitHub Pages: four A records and four AAAA records on the bare domain, and `www` as a CNAME to `goalie3119.github.io`. Don't attach it to a Vercel project. The `CNAME` file in this repo tells GitHub which domain to serve. |
| Web3Forms | web3forms.com | Delivers contact-form messages to mgrdesigns04@gmail.com. The access key is in the form's `data-key`. |

## Editing content

Everything is in the Studio. Lists are capped to what each page can hold: 3 projects, 3 timeline entries, 6 clients, 8 archive photos and 4 social links. Changes appear on the site after **Publish**, usually within a few seconds of refreshing.

## Changing the design or code

Edit `index.html` and push to `main`; GitHub Pages republishes in about a minute.

For the Studio:

```bash
cd studio
npm install
npm run dev       # local Studio at http://localhost:3333
npx sanity deploy # publish Studio changes
```

If the site ever moves to another address, add it in Sanity under **API → CORS origins**, or the site can't load its content there. `studiosmgr.com` and `www.studiosmgr.com` are already allowed.

```bash
cd studio && npx sanity cors add https://your-new-domain.com --no-credentials
```
