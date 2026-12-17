# FALONE Couture mock store: implementation plan

**Goal:** build the unlisted mock store described in the spec and push a Cloudflare preview.
**Spec:** `docs/superpowers/specs/2026-12-17-falone-couture-design.md`. Executed inline, tests first for logic.

## Global constraints
- No prices, currency or totals anywhere. No payment number fields. Nothing typed leaves the browser.
- Shoot photos for ready colours only; "gpt" images for made-to-order colours only.
- Everything under `/preview/falone/` and `/assets/preview/falone/`. Not merged to `main`.

## Review focus
- Corrupt or blocked `localStorage`; unknown `?colour=`; bag lines whose colour no longer exists.
- White or pale dress backgrounds: text and focus rings still readable.
- Keyboard and reduced-motion use of the opening.

## Tasks
- [ ] 1. **Assets.** `scripts/falone-assets.mjs <source-dir>` writes `img/<name>-{640,1200,2000}.webp`, plus fonts.
- [ ] 2. **Catalogue and rules.** `data/catalogue.json`; `js/catalogue.js` (`findColour`, `colourOrFirst`, `inkFor`); `js/bag.js` (`addLine`, `setQty`, `removeLine`, `countPieces`, `readBag`, `writeBag`); `js/message.js` (`orderMessage`, `whatsappUrl`). Unit tests in `tests/unit/falone.test.js`.
- [ ] 3. **Pages.** `scripts/falone-pages.mjs` exports `renderPages(catalogue)` and writes seven pages. A unit test compares the output to disk.
- [ ] 4. **Look and behaviour.** `css/site.css`, `js/theme.js`, and one script per page.
- [ ] 5. **Browser tests.** `tests/e2e/falone.spec.js` at 375 and 1280 px; visual check of every page.
- [ ] 6. **Full suite, independent review, push, check the live preview.**
