# negative mountain – website

The website of negative mountain, live at <https://negativemountain.github.io/>.

---

## Part 1: For the band

### How to change something on the website

You edit the website in your browser with **Pages CMS**. You do not need to install anything.

1. Go to **<https://app.pagescms.org>**.
2. Sign in:
   - If you have a GitHub account: click **Sign in with GitHub**.
   - If you were invited by email: use the link in the invitation email (no GitHub account needed).
3. Pick the project **negativemountain.github.io**.
4. On the left you see the sections:
   - **Band info** – name, tagline, bio, members, email, social links, big top photo
   - **Releases** – singles, EPs, albums (newest first)
   - **Shows** – upcoming concerts (soonest first)
   - **Photos** – the photo grid
   - **Legal pages** – Impressum and Datenschutz
5. Change what you want and click **Save**.
6. About **1–2 minutes** later the change is live on the website. (Reload the page; if you still see the old version, wait a moment and reload again.)

Every save is stored in the history, so nothing is ever lost. If something breaks, ask the technical helper to undo it.

### Tips

- **Shows:** add a new show with the "Add" button, delete old shows after they happened. Drag entries to change the order.
- **New release on Bandcamp:** add an entry in *Releases* at the top. The help text under "Bandcamp ID" explains where to find the number for the player.
- **Photos and covers:** click the image field and upload. Put covers into the `covers` folder and band photos into the `photos` folder. Use JPG files, ideally not bigger than about 2 MB (2000 px wide is plenty).
- Always fill in the "description (for blind visitors)" fields: one sentence about what is in the picture.

### What are [placeholders]?

Any text that starts with a square bracket, like `[Member name]` or `[booking@example.com]`, is a **placeholder**: we did not know the real text yet. Placeholders are shown **highlighted** on the website so they are easy to spot. Replace each one with the real text (without the brackets). When all are gone, tell the technical helper so they can switch off the "draft" banner.

Important: the **Impressum** and **Datenschutz** pages must contain your real name, postal address and email before the site is officially announced. German law requires this.

---

## Part 2: For the technical helper

### Structure

Plain Jekyll site, built by the default GitHub Pages build (branch deploy, no custom Action, only GitHub Pages' default plugins). Repo root = site root.

| Path | What |
| --- | --- |
| `_config.yml` | Site settings, incl. `draft: true` |
| `_data/band.yml` | Band info, members, socials |
| `_data/releases.yml` | Releases (`releases:` list) |
| `_data/shows.yml` | Shows (`shows:` list) |
| `_data/photos.yml` | Photo grid (`photos:` list) |
| `_layouts/`, `_includes/`, `index.html`, `assets/` | Templates, CSS, JS, fonts |
| `images/` | Uploads (`images/covers/`, `images/photos/`) |
| `impressum.md`, `datenschutz.md` | Legal pages (German) |
| `.pages.yml` | Pages CMS configuration (editing forms) |
| `mockup/` | Original design mockup, excluded from the build |
| `Gemfile` | Local preview only; GitHub Pages ignores it |

Conventions:

- Strings starting with `[` are placeholders; the templates highlight them.
- Dates are `yyyy-MM-dd`.
- Pages CMS rewrites the YAML files when saving, so **comments in `_data/*.yml` are removed** on the first save from the CMS. Put documentation into `.pages.yml` (field descriptions) instead. `settings.content.merge: true` in `.pages.yml` keeps keys that have no form field.
- If you add a key to a data file, also add a field for it in `.pages.yml`.

### Local preview with Docker

From the repo root:

```sh
docker run --rm -it -v "$PWD":/site -w /site -p 4000:4000 ruby:3.3 \
  sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --livereload=false"
```

Then open <http://localhost:4000>. The `github-pages` gem pins the same Jekyll and plugin versions GitHub uses.

### Making the site final (remove the draft banner)

When all placeholders are replaced and Impressum/Datenschutz are complete, set in `_config.yml`:

```yaml
draft: false
```

This removes the draft banner and the `noindex` tag so search engines can index the site. (`_config.yml` is not in the CMS; edit it on github.com or locally.)

### Custom domain (e.g. at IONOS)

Values from GitHub's docs ("Managing a custom domain for your GitHub Pages site"); check them again before changing DNS.

1. Recommended first: verify the domain for the organization (org **Settings → Pages → Add a domain**, then add the TXT record `_github-pages-challenge-negativemountain.<domain>` that GitHub shows). This prevents domain takeovers.
2. Repo **Settings → Pages → Custom domain**: enter e.g. `www.example.com` and save. This commits a `CNAME` file to the repo root (pull it if you work locally).
3. At IONOS (Domains & SSL → your domain → DNS):
   - Apex `@`: four `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; optional `AAAA` records `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`. Remove IONOS' default A/AAAA records for `@`.
   - `www`: `CNAME` to `negativemountain.github.io` (without repo name).
4. Wait for DNS, then tick **Enforce HTTPS** in Settings → Pages.
5. Change `url:` in `_config.yml` to the new domain (e.g. `https://www.example.com`).

### One-time setup in the browser (done by the repo owner)

**GitHub Pages**

1. Create the organization `negativemountain` and the public repo `negativemountain.github.io`, push this repo to `main`.
2. Repo **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. After the first build (Actions tab, "pages build and deployment") the site is live at <https://negativemountain.github.io/>.

**Pages CMS**

1. Go to <https://app.pagescms.org> and sign in with GitHub.
2. Install the Pages CMS GitHub App on the **negativemountain organization** (you must be an org owner, or an owner must approve the request). Choose **Only select repositories** → `negativemountain.github.io`. The installation can be changed later at github.com → org **Settings → GitHub Apps → Pages CMS → Configure**.
3. Open the repo in Pages CMS and check that Band info / Releases / Shows / Photos / Legal pages open without errors.
4. Give the band access, either:
   - **with GitHub accounts:** add each member to the org/repo on GitHub with write access; they then sign in with GitHub; or
   - **without GitHub accounts:** in Pages CMS open the repo → **Collaborators** and invite them by email. They sign in via the email link. Collaborators can edit content and media but cannot change `.pages.yml` or invite others. Their saves are committed by the Pages CMS app.

### Handing over ownership

The site belongs to the GitHub organization, not to a person. To hand it over:

1. Invite the new person to the org (org **Settings → People → Invite member**) and give them the **Owner** role once they accept.
2. Make sure there are always at least two owners (e.g. both band members) so access is never lost.
3. The previous helper can then leave the org (or be downgraded to member).
4. The Pages CMS app installation belongs to the org and keeps working. Pages CMS email collaborators are tied to the repo in Pages CMS, not to a person; a new owner can manage them after signing in with GitHub.
5. If a custom domain is used, the IONOS account holder must also be transferred or kept in the band.
