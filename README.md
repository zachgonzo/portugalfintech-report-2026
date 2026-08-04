# Portugal Fintech Report 2026 — landing page scaffold

Static HTML/CSS/JS scaffold matching the structure of last year's report
(report.portugalfintech.org/2025): hero, intro video, 6 numbered chapters,
the ecosystem "wheel" infographic, and footer. All copy is placeholder —
swap it for real 2026 content.

## Preview locally

Don't just double-click `index.html` — the wheel loads its data via
`fetch()`, which browsers block on the `file://` protocol. Run a tiny local
server from this folder instead:

```
npx serve .
# or
python3 -m http.server 8000
```

Then open the printed localhost URL.

## What to replace before launch

- **Copy**: every `[Placeholder ...]` block in `index.html`.
- **Sponsor/startup logos**: `.sponsor-placeholder` spans — swap for real `<img>` logos.
- **Videos**: `.video-poster` divs in `index.html` are gradient placeholders.
  Replace with either a real `<img>` (thumbnail) + `<video>` element, or embed
  Vimeo/YouTube and keep the custom play-button/progress-bar skin from `main.js`.
- **Ecosystem wheel**: edit `data/ecosystem-wheel.json` — the SVG in `js/wheel.js`
  regenerates itself from that file, no code changes needed. This is also the
  file to regenerate from an Airtable export (see the research doc, section 5,
  for the build-time-sync approach).
- **Colors/fonts**: CSS variables at the top of `css/styles.css`
  (`--hero-dark/mid/light`, `--cream`, `--lavender`, `--accent`) — currently
  eyeballed from the 2025 site, swap in exact brand hex values if you have them.

## Deploy to GitHub Pages

1. Push this folder to a repo, e.g. `portugalfintech/report-2026`.
2. Repo → **Settings → Pages** → Source: `main` branch, root.
3. Site is live at `https://<org>.github.io/report-2026/` within a minute or two.
4. For the real subdomain: add a `CNAME` file at the repo root containing just
   `report.portugalfintech.org` (or whatever 2026 subdomain you pick), then in
   Wix → Domains → Manage DNS Records add a CNAME record: host `report`,
   value `<org>.github.io`. Re-enter the same custom domain under GitHub Pages
   settings and enable "Enforce HTTPS." DNS can take up to ~48h to propagate,
   so do this a few days ahead of launch, not the same day.
