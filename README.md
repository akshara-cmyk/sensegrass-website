# Sensegrass website

The Sensegrass marketing site, built with **Next.js** from the approved designs, served as a static site by nginx in Docker on AWS. Text lives in content files in `content/`. Blog posts are written in the Sensegrass admin panel (adminfarmos), and form entries are saved in the same database as before, so the admin panel sees them as it did with version 1 of the website.

## Pages

| URL | Page | Content file |
| --- | --- | --- |
| `/` | Home: hero, problem, Living Rock, closed loop, YieldSync / TerrainSync tabs, proof, trust, FAQ, CTA | `content/home.json`, `content/landscapes.json` |
| `/platform/` | Platform | `content/platform.json` |
| `/solutions/` | Solutions | `content/solutions.json` |
| `/blog/` | Blog: posts from the admin panel and from `content/blog/` | see *Blog posts* below |
| `/company/` | Company | `content/company.json` |
| `/investors/` | Investors (with deck request form) | `content/investors.json` |
| `/demo/` | Book a demo (with form) | `content/demo.json` |
| every page | Navigation bar, footer, page titles and search descriptions | `content/nav.json`, `content/footer.json`, `content/seo.json` |

## Changing text

Edit the JSON file for the page in `content/`, commit, and push; the site rebuilds on the next deploy. Keep the keys as they are and only change the text values.

A few fields labelled *(advanced)* control where callout labels sit on the YieldSync and TerrainSync animations. Leave them unless you are moving a callout.

## Running it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished static site to /out
npm run lint       # code checks
npm test           # opens every page and both forms in a headless browser (run npm run build first;
                   # first time only: npx playwright install chromium)
npm run test:api   # tests the form receiver with a stand-in database
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, the form receiver tests, the build, the browser tests and `npm audit` on every pull request and push to main.

Requires Node 18.18 or newer.

## Hosting (Docker on AWS)

```bash
docker build --secret id=mongodb_uri,env=MONGODB_URI -t sensegrass-website .
docker run -d -p 80:80 -e MONGODB_URI="$MONGODB_URI" --restart unless-stopped sensegrass-website
```

The image contains the static site (nginx) and the form receiver (`server/api.mjs`, a small Node program). nginx serves the pages and passes `/api/*` to the form receiver.

**`MONGODB_URI`** is the address of the Sensegrass database (the same one the admin panel uses), including its password. Keep it in the hosting's secret settings; never commit it, and never give it a `NEXT_PUBLIC_` name (that would publish it in the browser). It is used twice:
- at **build** time (the `--secret`), to fetch the blog posts published in the admin panel;
- at **run** time (the `-e`), so the form receiver can save form entries.

Without it the site still runs: the blog shows only the posts in `content/blog/`, and the forms answer *temporarily unavailable*.

## Forms

*Book a demo* (`/demo/`) and *Request the deck* (`/investors/`) post to `/api/consult-form`. The form receiver saves each entry in the **`consultforms`** collection with the same fields as version 1 (`firstName`, `lastName`, `email`, `organizationName`, `subject`, `message`, `source`, `submittedAt`), so they appear in the admin panel as before:
- `subject` is `solution` (see a demo), `pilotTesting` (run a pilot), `collaboration` (partner) or `investment` (deck request);
- the extra answers (industry, solution, investor stage, the product page the visitor came from) are written at the top of `message`;
- as in version 1, the same email address can send one request per 24 hours.

`/api/subscribe-email` (collection **`subscribeemails`**) is kept from version 1 for a newsletter sign-up, if one is added. Both endpoints ignore entries that fill in the hidden spam-trap field and accept a few requests per minute per visitor.

## Blog posts

Posts are written and published in the **Sensegrass admin panel (adminfarmos)**, as before. Before each build, `scripts/sync_admin_blogs.mjs` reads the posts that are published and live there (and whose publish date has passed) from the database and turns them into pages at `/blog/<post-address>/`. Posts imported from the previous website are Markdown files in `content/blog/`; a post from the admin panel with the same address replaces the file.

A new post appears after the next build. To make that automatic, rebuild after publishing, or add the hosting's build hook as the GitHub secret `BUILD_HOOK_URL` so `.github/workflows/rebuild-blog.yml` triggers a rebuild every morning (06:00 IST).

Images that cannot be loaded from the admin panel's storage are left out, and a site photo is used as the cover. To test without the database: `ADMIN_BLOGS_FILE=export.json npm run blog:sync`.

Old addresses from version 1 (`/blogs`, `/blogs/blogpost/<name>`, `/blogs/blogpost/<name>/<id>`) redirect to the new blog (nginx in Docker; `public/_redirects` is generated for Netlify too).

## How it is built

- `app/`: one route per page. Each route loads its content JSON and renders the page component.
- `components/pages/*.jsx` and `*.css`: the page components, converted one-to-one from the approved design files, animations included. Text is read from `content/`.
- `lib/dc.js`: small helpers (inline-style parsing, word-by-word and masked-headline text effects).
- `public/images/`: all imagery (Living Rock layers, farm and forest scenes, blog images).
- `lib/forms.js`: the shared submit handler for both forms. It shows the thank-you message only when the form receiver saved the entry; otherwise the form stays filled in and shows an error (or the receiver's own message, such as the 24-hour limit).
- `server/`: the form receiver (`api.mjs`), its start script for Docker (`start.sh`) and its one dependency.
- `lib/blog.js`, `components/pages/Blog.jsx`, `app/blog/`: the blog. `scripts/sync_admin_blogs.mjs` fetches admin-panel posts; `scripts/build_redirects.mjs` writes the old-address redirects.
- `app/fonts.js` and `app/fonts/`: the five typefaces, self-hosted, with size-matched fallbacks so text does not jump while they load.
- `app/icon.svg`, `app/apple-icon.png`, `public/favicon.ico`: the Sensegrass mark for browser tabs and phone home screens. `public/images/og.jpg` is the image shown when a page is shared.

## Before launch

- Replace the placeholders in square brackets, such as `[00]` figures, `[NAME]`, `[ROLE]`, `[CUSTOMER OR PARTNER QUOTE …]` and `[ANSWER …]`. They are in the `content/` files. The Global Partners panel on the home page shows kinds of partner and countries, not logos (`content/home.json`).
- Some links still point to `#` (for example *Log in*, *All news* and *Open roles*) until those pages exist.
- Confirm `siteUrl` in `content/seo.json` (currently `https://sensegrass.com`).
- Send one real test entry through each form on the live site and check it appears in the admin panel (database collection `consultforms`).
