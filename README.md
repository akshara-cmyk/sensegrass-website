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

The database is **not** inside the container. The site connects to the existing Sensegrass database (the same one version 1 and the admin panel use), and the connection is set up in the code, as in version 1: the code reads the database address from a `.env` file in the project folder.

1. In the project folder on the server, create a file named `.env` (it is ignored by git, so it is never committed) with one line:
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.example.net/database
   ```
   Version 1's `.env` works as it is: its `NEXT_PUBLIC_MONGODB_URI` line is accepted too.
2. Build and run:
   ```bash
   docker build -t sensegrass-website .
   docker run -d -p 80:80 --restart unless-stopped sensegrass-website
   ```

The image contains the static site (nginx) and a small Node server (`server/api.mjs`) for the forms and the live blog. nginx serves the pages and passes `/api/*` to it. The address is used only on the server: during the build to create pages for the posts published so far, and while running to save form entries and show new posts. It never reaches the browser (in the new code it is read by `server/dburl.mjs` only).

With the `.env` file the address ends up inside the image, as with version 1. To keep it out of the image instead, leave out the `.env` file and pass it from the hosting's secret settings: `docker build --secret id=mongodb_uri,env=MONGODB_URI …` and `docker run -e MONGODB_URI=… …`. An address given this way takes priority over the `.env` file.

Without an address the site still runs: the blog shows only the posts built into it, and the forms answer *temporarily unavailable*.

## Forms

*Book a demo* (`/demo/`) and *Request the deck* (`/investors/`) post to `/api/consult-form`. The form receiver saves each entry in the **`consultforms`** collection with the same fields as version 1 (`firstName`, `lastName`, `email`, `organizationName`, `subject`, `message`, `source`, `submittedAt`), so they appear in the admin panel as before:
- `subject` is `solution` (see a demo), `pilotTesting` (run a pilot), `collaboration` (partner) or `investment` (deck request);
- the extra answers (industry, solution, investor stage, the product page the visitor came from) are written at the top of `message`;
- as in version 1, the same email address can send one request per 24 hours.

`/api/subscribe-email` (collection **`subscribeemails`**) is kept from version 1 for a newsletter sign-up, if one is added. Both endpoints ignore entries that fill in the hidden spam-trap field and accept a few requests per minute per visitor.

## Blog posts

Posts are written and published in the **Sensegrass admin panel (adminfarmos)**, as before, and appear on the website straight away, the same way version 1 worked: the site's server reads them from the admin panel's database when someone opens the blog (`GET /api/blogs`, cached for one minute).

- The blog list (`/blog/`) shows the posts built into the page and adds any newer ones from the admin panel when it loads.
- A post's address is `/blog/<post-address>/`. Posts that already existed when the site was built have their own page (good for search engines); a post published later is served by `/blog/live/`, which loads it from the admin panel (nginx falls back to it for any `/blog/<name>/` without a built page).
- A post shows once it is published and live in the admin panel and its publish date has passed.
- During the build, `scripts/sync_admin_blogs.mjs` also builds pages for the posts published so far, so after each deploy every post has a full page. No scheduled rebuild is needed.
- Posts imported from the previous website are Markdown files in `content/blog/`; their cover images are in `public/images/blog/`.
- Images that cannot be loaded from the admin panel's storage are left out, and a site photo is used as the cover.
- Old addresses from version 1 (`/blogs`, `/blogs/blogpost/<name>`, `/blogs/blogpost/<name>/<id>`) redirect to `/blog/<name>/`.

To test without the database: `ADMIN_BLOGS_FILE=export.json npm run blog:sync`.


**Article layout (as in version 1).** Posts from the admin panel are shown with version 1's template: the introduction, then up to five sections of text beside the section's picture (graphs, maps, photos) with its caption, alternating sides (the third section's picture runs full width under its text), then References (the post's links), the closing note, and *About the author* with photo, LinkedIn and their note. The 2025 articles that were built into version 1's code use the same layout (`content/blog-v1/`). Code: `server/blogs.mjs` (admin post → layout, shared by the build and the live server) and `components/pages/BlogParts.jsx`.

**Pictures.** Pictures uploaded in the admin panel stay in its storage (AWS S3, bucket `farmos-prod`) and are linked as they are. If the storage does not answer, the page leaves the picture out (the text closes up, the author's initials replace the photo) and shows it again as soon as the storage works; nothing is removed from the post.

**Saved copy.** `content/blog-db/blogsubmissions.json` is a copy of the published admin-panel posts (authors' emails removed). The build uses it when the database cannot be reached, so the articles always keep their layout. Posts published later appear through the live server.

## How it is built

- `app/`: one route per page. Each route loads its content JSON and renders the page component.
- `components/pages/*.jsx` and `*.css`: the page components, converted one-to-one from the approved design files, animations included. Text is read from `content/`.
- `lib/dc.js`: small helpers (inline-style parsing, word-by-word and masked-headline text effects).
- `public/images/`: all imagery (Living Rock layers, farm and forest scenes, blog images).
- `lib/forms.js`: the shared submit handler for both forms. It shows the thank-you message only when the form receiver saved the entry; otherwise the form stays filled in and shows an error (or the receiver's own message, such as the 24-hour limit).
- `server/`: the site's small server (`api.mjs`: forms and live blog; `blogs.mjs`: turns admin-panel posts into website posts, shared with the build), its Docker start script (`start.sh`) and its dependencies.
- `lib/blog.js`, `components/pages/Blog.jsx`, `app/blog/`: the blog. `scripts/sync_admin_blogs.mjs` fetches admin-panel posts; `scripts/build_redirects.mjs` writes the old-address redirects.
- `app/fonts.js` and `app/fonts/`: the five typefaces, self-hosted, with size-matched fallbacks so text does not jump while they load.
- `app/icon.svg`, `app/apple-icon.png`, `public/favicon.ico`: the Sensegrass mark for browser tabs and phone home screens. `public/images/og.jpg` is the image shown when a page is shared.

## Before launch

- Replace the placeholders in square brackets, such as `[00]` figures, `[NAME]`, `[ROLE]`, `[CUSTOMER OR PARTNER QUOTE …]` and `[ANSWER …]`. They are in the `content/` files. The Global Partners panel on the home page shows kinds of partner and countries, not logos (`content/home.json`).
- Some links still point to `#` (for example *Log in*, *All news* and *Open roles*) until those pages exist.
- Confirm `siteUrl` in `content/seo.json` (currently `https://sensegrass.com`).
- Send one real test entry through each form on the live site and check it appears in the admin panel (database collection `consultforms`).
