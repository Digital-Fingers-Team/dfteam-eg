# dfteam-eg.com

Official website of **DF Team (فريق الأنامل الرقمية, Digital Fingers Team)**, Benha Educational Administration, Egypt.

Plain HTML, CSS and JavaScript, served by GitHub Pages from this repository (`main` branch, root folder, custom domain in `CNAME`). There is no framework and no `npm install`.

## How the site is organised

| Path | What it is |
|---|---|
| `data/` | **All content.** Projects, research, team, activities, page text and interface strings, each in Arabic and English. |
| `tools/build.mjs` | Turns `data/` into the HTML pages. Needs only Node.js 20+, no packages. |
| `assets/css/site.css` | The design system (colours, type, layout). One file. |
| `assets/js/site.js` | Small optional script: theme toggle, mobile menu, project filter. Pages work without it. |
| `assets/img/` | Images, already resized (WebP). |
| `assets/fonts/` | IBM Plex Sans Arabic and IBM Plex Mono (SIL Open Font License). |
| `papers/` | Research PDFs linked from the research pages. |
| `index.html`, `en/`, `projects/`, `research/`, … | **Generated pages.** Do not edit them by hand: edit `data/` and rebuild. `tools/generated.txt` lists every generated file. |

Arabic is the default language at `/`. English is at `/en/`. Every page exists in both.

## Changing content

1. Edit the right file in `data/`:
   - a project → `data/projects.mjs`
   - a research paper → `data/research.mjs` (put the PDF in `papers/`)
   - a team member → `data/people.mjs`
   - an activity → `data/activities.mjs`
   - About, Home, Open source or Contact text → `data/pages.mjs`
2. Rebuild:
   ```sh
   node tools/build.mjs
   ```
   The build checks the data first (missing translations, unknown people, missing images or PDFs, bad links) and stops with a clear message if something is wrong. `node tools/build.mjs --check` only checks.
3. Commit `data/` together with the regenerated pages, and push. GitHub Pages publishes within a few minutes.

Check the result locally with any static server, for example `python3 -m http.server` in this folder, then open http://localhost:8000.

### Rules for content

- Only publish what a source supports: the repository, the paper, or a documented event. No invented numbers, awards or partners.
- Write both `ar` and `en` for every text field.
- Describe a project's real state. Use `status: 'live'` only when the demo link works.
- A repository without a `LICENSE` file is not open source in the legal sense. Set `license: null` until one is added.
- Most team members are minors: list name and role only, never age, school grade, phone or personal accounts.

### Images

Images are committed already resized. When adding one, export WebP files with these names and sizes (any tool works, for example squoosh.app):

| Use | Files | Size |
|---|---|---|
| Team photo | `assets/img/team/<id>-160.webp`, `-320.webp` | square, 160 and 320 px |
| Activity photo | `assets/img/activities/<id>-480.webp`, `-960.webp` | 4:3, 480 and 960 px wide |
| Project screenshot | `assets/img/projects/<slug>-800.webp`, `-1600.webp`, `-og.jpg` | 16:10, 800 and 1600 px wide; social image 1200×630 JPEG |

Then set `photo: true` (people, activities) or `screenshot: true` (projects).

## Design

Colours and tokens follow the DF Team brand board (`docs/brand-board-reference.jpg`); the DF letters in the header come from the team emblem (`assets/img/brand/df-badge-source.jpg`). The board's gradients and glow effects are deliberately not used. See `docs/DESIGN.md` for the system and the reasoning.

## Quality checks

```sh
node tools/build.mjs          # validates data, writes pages
node tools/verify.mjs         # checks every internal link, image, title, description, heading and lang attribute
node tools/verify.mjs --external   # also checks external links (repositories, demos)
```
