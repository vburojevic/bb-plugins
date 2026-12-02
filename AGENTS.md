# bb-plugins

The index of the bb plugins vburojevic lists on the BB Community marketplace. The repo ships one thing: `README.md` as github.com renders it.

`npm run build` writes `README.md`, `icons/` and `assets/hero-*.svg` from the live marketplace catalog. Which plugins appear is decided by the marketplace, never by hand. `plugins.order.json` sets the featured plugin and the sections, `showcase.json` sets each card's screenshot, and `scripts/hero.mjs` places each plugin in the hero.

## vstack
- Landing: push-main
- Release authority: standing (owner, 2026-12-02)
- Platforms: web (a README on github.com; no site, no app)
- Verify: `GITHUB_TOKEN="$(gh auth token)" npm run build` must end with `✓ README.md` and no `✗` or `⚠` line. Then look at the page as github.com draws it, not as a local markdown preview:
  - Push a branch and screenshot `https://github.com/vburojevic/bb-plugins/tree/<branch>` with Playwright (vstack:web) at 1440 and 390 px, in light and dark.
  - Pass: no broken image, every jump link under the hero lands on its card, no tinted table row, and every listed plugin has a card.
- Release: there are no tags and no CI. The page is live when `main` is pushed. After the push, run the same check on `https://github.com/vburojevic/bb-plugins`, and when the plugin count changed, fix the count in the repo description with `gh repo edit --description`.
- Review bots: none
- Never: edit `README.md`, `icons/` or `assets/hero-*.svg` by hand; they are generated.
