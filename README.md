# Mateo Gonzales portfolio

A portfolio shaped like a hardcover book: open the cover, turn pages, jump around with the sticky-note tabs.

- **Live site:** https://goalie3119.github.io/mateo-portfolio/
- **Edit content:** https://mateogonzales.sanity.studio (log in, change text or pictures, press **Publish**)

## How it fits together

| Part | Where | What it does |
| --- | --- | --- |
| `index.html` | GitHub Pages | The whole site: layout, page turns, contact form, full-screen image viewer. On load it fetches the published content from Sanity and fills the pages in. Anything left empty in Sanity falls back to the text already in this file. |
| `studio/` | sanity.studio | The editing app. One "Portfolio" document with a tab per section of the book. |
| Sanity project `1qkr7z72` | sanity.io | Stores the content and pictures, and resizes images for the page. |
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

If the site moves to a new address (for example a custom domain), add it in Sanity under **API → CORS origins**, or the site can't load its content there:

```bash
cd studio && npx sanity cors add https://your-new-domain.com --no-credentials
```
