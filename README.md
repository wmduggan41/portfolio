# iamduggan.com

William Duggan's portfolio: one hand-written HTML page, one stylesheet, one font file.
No framework, no build step, no theme, no plugins, nothing that needs updating to keep working.

## What's here

| File | What it is |
|---|---|
| `index.html` | The whole site. Every section is marked with a comment banner. |
| `assets/css/site.css` | All styling. Colors live at the top in `:root`. Also holds the print layout that turns the page into a résumé. |
| `assets/fonts/archivo-latin.woff2` | Archivo, self-hosted (SIL Open Font License). |
| `assets/img/` | Portrait, project screenshots (`work/`), favicon, link-preview image. |
| `resume.pdf` | The downloadable résumé, generated from `index.html`. |
| `CNAME` | Tells GitHub Pages to serve the site at `iamduggan.com`. |
| `404.html` | Sends old or broken links back to the home page. |

## Making an edit

1. Open `index.html` (on GitHub you can click the pencil icon and edit in the browser).
2. Find the section by its comment banner: HERO, ABOUT, SELECTED IMPACT, PROJECTS, EXPERIENCE, SKILLS, CONTACT.
3. To add an item, copy an existing block and change the text. For a project, put a screenshot (about 1200px wide, `.webp` or `.jpg`) in `assets/img/work/`.
4. Commit to `master`. GitHub Pages republishes in about a minute.

To preview locally: open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Updating the résumé PDF

The page has a print layout built in, so the PDF always matches the site.

* Easiest: open https://iamduggan.com in Chrome, press Ctrl/Cmd + P, choose **Save as PDF**, paper size Letter, and save it over `resume.pdf`.
* Scripted: see the comments in `tools/make-resume-pdf.js` (also refreshes the link-preview image).

## Hosting

The repo is already linked to a Netlify site. Either host works; pick one.

### Option A: keep Netlify (no DNS change if the domain already points there)

In Netlify: **Site configuration → Build & deploy → Build settings**, clear **Base directory** and **Build command**, and set **Publish directory** to `.` (the old values pointed at the Hugo folder, which no longer exists). `netlify.toml` in this repo holds the same settings.

### Option B: GitHub Pages (free, one less account)

One-time setup:

1. Repo **Settings → Pages**: Source **Deploy from a branch**, branch **master**, folder **/ (root)**. Save.
2. In the same screen, Custom domain: `iamduggan.com`. Tick **Enforce HTTPS** once the certificate is issued.
3. At your domain registrar's DNS settings, replace any old records for the site (for example Netlify's) with:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | wmduggan41.github.io |

DNS can take up to a day to settle. After that, the Netlify site can be deleted.
