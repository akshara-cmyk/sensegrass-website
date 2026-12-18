# Sensegrass website

The Sensegrass marketing site, built with **Next.js** from the approved designs. Every word on the site lives in editable content files, and non-developers can change it in a browser at **`/admin`**.

## Pages

| URL | Page | Content file |
| --- | --- | --- |
| `/` | Home: hero, problem, Living Rock, closed loop, YieldSync / TerrainSync tabs, proof, trust, FAQ, CTA | `content/home.json`, `content/landscapes.json` |
| `/platform/` | Platform | `content/platform.json` |
| `/solutions/` | Solutions | `content/solutions.json` |
| `/impact/` | Impact | `content/impact.json` |
| `/company/` | Company | `content/company.json` |
| `/investors/` | Investors (with deck request form) | `content/investors.json` |
| `/demo/` | Book a demo (with form) | `content/demo.json` |
| every page | Navigation bar, footer, page titles and search descriptions | `content/nav.json`, `content/footer.json`, `content/seo.json` |

## Changing text

### In the browser (no code)

1. Go to `https://<your-site>/admin` and choose **Login with GitHub**.
2. Choose **Pages** (for example *Home page*) or **Site-wide** (navigation, footer, page titles).
3. Open a section. Each field is labelled with the text it currently shows. Lists such as the FAQ, awards or team can have items added, removed and reordered. Lists that are drawn onto fixed artwork (the five Living Rock stages, the five YieldSync and TerrainSync stages and their callouts) can be edited but always keep five items, and a solution's *Status* is chosen from a list.
4. Click **Save**, then **Publish**. Netlify rebuilds the site in about a minute.

The editor uses an editorial workflow: changes are saved as drafts and only go live when someone publishes them.

### In the code

Edit the JSON file for the page in `content/`, commit, and push. Keep the keys as they are and only change the text values.

A few fields labelled *(advanced)* control where callout labels sit on the YieldSync and TerrainSync animations. Leave them unless you are moving a callout.

## Running it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished static site to /out
npm run lint       # code checks
npm test           # opens every page and both forms in a headless browser (run npm run build first;
                   # first time only: npx playwright install chromium)
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, build, tests and `npm audit` on every pull request, including drafts saved from `/admin`, so a content change that would break the site fails its check before anyone publishes it. In Netlify, keep **Deploy Previews** on for pull requests too.

Requires Node 18.18 or newer.

## Deploying on Netlify (one-time setup)

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project** and pick the repo. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).
3. **Create a GitHub OAuth app** (GitHub → Settings → Developer settings → OAuth Apps → New OAuth App, or the same under the organisation that owns the repo):
   - Homepage URL: the site address, for example `https://sensegrass.com`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   Copy the **Client ID** and generate a **Client secret**.
4. In Netlify: **Project configuration → Access & security → OAuth → Authentication providers → Install provider → GitHub**, and paste the Client ID and secret.
5. **Give each editor access.** Editors sign in to `/admin` with their own GitHub account, so each one needs a (free) GitHub account with **Write** access to this repository (GitHub → repo → Settings → Collaborators).
6. Set the live address once, in `content/seo.json` → `siteUrl` (or in `/admin` → *Site-wide → Page titles and search descriptions*). It is used for social previews, the sitemap and `/robots.txt`. Then run `npm run cms:config` so the editor's *View live* link matches (or run it with `SITE_URL=https://… npm run cms:config`).

Netlify Identity and Git Gateway are not used. If the repository moves, run `CMS_REPO=<owner>/<repo> npm run cms:config` (or change the default in `scripts/build_cms_config.py`).

**Forms.** The *Book a demo* and *Request the deck* forms use Netlify Forms. Submissions appear under **Forms** in Netlify, where you can add email notifications.

## How it is built

- `app/`: one route per page. Each route loads its content JSON and renders the page component.
- `components/pages/*.jsx` and `*.css`: the page components, converted one-to-one from the approved design files, animations included. Text is read from `content/`.
- `lib/dc.js`: small helpers (inline-style parsing, word-by-word and masked-headline text effects).
- `public/images/`: all imagery (Living Rock layers, farm and forest scenes). Images uploaded through the editor go to `public/images/uploads/`.
- `lib/forms.js`: the shared submit handler for both forms. It shows the thank-you message only when Netlify accepted the entry; otherwise the form stays filled in and shows an error.
- `app/fonts.js` and `app/fonts/`: the five typefaces, self-hosted, with size-matched fallbacks so text does not jump while they load.
- `app/icon.svg`, `app/apple-icon.png`, `public/favicon.ico`: the Sensegrass mark for browser tabs and phone home screens. `public/images/og.jpg` is the image shown when a page is shared.
- `public/admin/`: the content editor (Decap CMS, pinned to 3.19.0 with an integrity hash; to upgrade, change the version and hash in `public/admin/index.html` together). `config.yml` is generated by `scripts/build_cms_config.py` from the content files; do not edit it by hand. Per-field rules (dropdowns, fixed list lengths, image fields) are in `OVERRIDES` at the top of the script. If you add or rename fields in `content/*.json`, run `npm run cms:config` (needs Python 3) to regenerate it.

## Before launch

- Replace the placeholders in square brackets, such as `[00]` figures, `[NAME]`, `[ROLE]`, `[CUSTOMER OR PARTNER QUOTE …]` and `[ANSWER …]`. They are all editable in `/admin`. The Global Partners panel on the home page shows kinds of partner and countries, not logos; edit them under *Home page → Lists (cards, stages, FAQs…) → Global partners*.
- Some links still point to `#` (for example *Log in*, *All news* and *Open roles*) until those pages exist.
- Confirm `siteUrl` in `content/seo.json` (currently `https://sensegrass.com`).
- Send one real test entry through each form on a Netlify deploy preview and check it appears under **Forms**, with an email notification switched on.

## Running with Docker

```bash
docker build -t sensegrass-website .
docker run --rm -p 8080:80 sensegrass-website
# then open http://localhost:8080
```

The image builds the static site and serves it with nginx. No `.env` is needed.
Note: the contact/demo/investor forms use Netlify Forms and the `/admin` editor uses Netlify sign-in, so those two only work when the site is hosted on Netlify.

## Blog posts from the admin panel

Posts written and published in the Sensegrass admin panel (adminfarmos) appear on `/blog/` automatically. Before each build, `scripts/sync_admin_blogs.mjs` reads them from the admin panel's database and turns them into blog pages; posts in `content/blog/` (the `/admin` editor) are shown alongside them.

Setup, once:
1. Give the build the database address as **`MONGODB_URI`** (server-side only, never a `NEXT_PUBLIC_` name):
   - Netlify: Site configuration > Environment variables.
   - Docker: `docker build --secret id=mongodb_uri,env=MONGODB_URI -t sensegrass-website .`
2. Make the site rebuild after a post is published: run a build (Netlify: "Trigger deploy"), call the build hook from the admin panel, or add the build hook URL as the GitHub secret `BUILD_HOOK_URL` so `.github/workflows/rebuild-blog.yml` rebuilds every morning.

A post appears once it is published and live in the admin panel and its publish date has passed. Images that cannot be loaded from the admin panel's storage are left out, and a site photo is used as the cover. To test without the database: `ADMIN_BLOGS_FILE=export.json npm run blog:sync`.
