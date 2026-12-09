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

1. Go to `https://<your-site>/admin` and sign in.
2. Choose **Pages** (for example *Home page*) or **Site-wide** (navigation, footer, page titles).
3. Open a section. Each field is labelled with the text it currently shows. Lists such as the FAQ, stages, awards or team can have items added, removed and reordered.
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
```

Requires Node 18.18 or newer.

## Deploying on Netlify (one-time setup)

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project** and pick the repo. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).
3. **Site configuration → Identity → Enable Identity.** Under *Registration*, choose **Invite only**.
4. **Identity → Services → Git Gateway → Enable.** This lets the editor save to the repo.
5. **Identity → Invite users**: invite everyone who should edit text. They get an email, set a password, and land in `/admin`.
6. In `public/admin/config.yml`, replace `site_url` with your live address.

**Forms.** The *Book a demo* and *Request the deck* forms use Netlify Forms. Submissions appear under **Forms** in Netlify, where you can add email notifications.

## How it is built

- `app/`: one route per page. Each route loads its content JSON and renders the page component.
- `components/pages/*.jsx` and `*.css`: the page components, converted one-to-one from the approved design files, animations included. Text is read from `content/`.
- `lib/dc.js`: small helpers (inline-style parsing, word-by-word and masked-headline text effects).
- `public/images/`: all imagery (Living Rock layers, farm and forest scenes). Images uploaded through the editor go to `public/images/uploads/`.
- `public/admin/`: the content editor (Decap CMS). `config.yml` is generated from the content files. If you add or rename fields in `content/*.json`, run `npm run cms:config` (needs Python 3) to regenerate it.

## Before launch

- Replace the placeholders in square brackets, such as `[00]` figures, `[NAME]`, `[LOGO]` and `[ANSWER …]`. They are all editable in `/admin`.
- Four footer links (for example *Log in* and *APIs*) still point to `#`.
- Fonts load from Google Fonts: Barlow, Barlow Condensed, Archivo, Inter and JetBrains Mono.
