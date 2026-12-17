# FALONE Couture: mock store ("Colour takes over")

**Status:** design approved in chat on 2026-12-17; this written spec awaits approval. A **mock to show the client**. Branch `build/falone`. Do not merge to `main` without asking.

## Who and why

FALONE Couture ("Effortlessly Elegant") makes women's kaftans. The only source is the Google Drive folder "Falone shoot" (`1XiVWx_2CgS1l75w9Z_ek12YyGAySLRTx`): 118 photos shot at Oyarifa Mall on 2026-11-26, and 30 images in a "gpt" folder. A web search on 2026-12-17 found no site or social account for the brand.

**Goal:** a store that looks and behaves like the real thing, so FALONE can see it and say yes.

**Success:** a visitor sees all three collections without leaving the home page, and can get from any dress to a finished order in four steps: choose colour, choose size, open the bag, order.

## Decisions made by the owner

| Question | Decision |
|---|---|
| Buying | Bag, then either a WhatsApp order or online checkout. Mock only. |
| Prices | Left out of the mock (2026-12-17). Ghana cedis when FALONE supplies them. |
| Colours seen only in the "gpt" folder | Listed as "Made to order" |
| Look | "Colour takes over" |
| Range | Three collections |

## Guardrails

- **Unlisted.** Everything is under `/preview/falone/`, with `<meta name="robots" content="noindex, nofollow">`. The worker already adds the `X-Robots-Tag` header. Not in the sitemap and not linked from the CTSD site. A thin top bar reads "Concept for FALONE Couture · prepared by CTSD · not yet published".
- **Nothing is sold.** No payment, no card or mobile money number fields, and no order data leaves the browser.
- **No invented facts.** No founder story, reviews, customer numbers, address, delivery times or fabric composition. Anything unknown is a visible placeholder.
- **No prices.** No amount, currency sign, subtotal or total appears anywhere, including the WhatsApp message.
- **Sample sizes are labelled** as samples on the dress pages.
- **Photos.** Only from the Drive folder. Shoot photos lead everywhere. "gpt" images are used only for made-to-order colours, with the note "Colour preview. The finished fabric may look slightly different."
- **Palette.** The CTSD navy and ember are not used here.

## The range

Three dresses, 19 colours. The collection names are working names until FALONE confirms them.

| | Ombré | Satin | Lace |
|---|---|---|---|
| Slug | `ombre` | `satin` | `lace` |
| Shape | Floor-length, deep front drape | Floor-length, wrap-style front, gathered puff sleeves | Knee-length, cape-wide, boat neck |
| Detail | Colour fades into cream and back | Glossy, one solid colour | Soft sheen, lace along the sides and hem |
| Ready now | Purple, Rust | Sky Blue, Magenta | Mustard, Olive |
| Made to order | Green, Blue, Red, Burgundy to Cream, Cream to Burgundy, Pink to Red, Charcoal | Soft Pink, Hot Pink, Black, White | Black, White |

Sample sizes: S, M, L, XL, 2XL. Every made-to-order colour also offers "My measurements" (bust, hips, height in cm).

The two sundresses ("Terrace Sundresses Overlook the Hills.png") are left out.

### Photos

Drive filenames. Shoot photos are 2858 × 3810 or the landscape equivalent.

| Collection | Shoot photos by time | Opening image | Product images |
|---|---|---|---|
| Ombré (25) | 102819–110806 | `110557` (rust) | Purple: `104015`, `102819`. Rust: `110557`, `110519`, `110209`. Both: `104303` |
| Satin (38) | 114754–122736 | `121436` (magenta) | Sky Blue: `114808`, `121840`, `114856`. Magenta: `121436`, `121543`, `122656`, `122736`. Both: `122035` |
| Lace (55) | 124927–133021 | `131929` (olive) | Mustard: `124935`, `130145`, `124927`. Olive: `131929`, `125229`, `130322`. Both: `125453`, `132607` |

| Made-to-order colour | "gpt" image |
|---|---|
| Ombré Green | Emerald Ombré Kaftan by the Balcony |
| Ombré Blue | Gradient Blue Couture Gown |
| Ombré Red | Contemplative Portrait in Gradient Drapery |
| Ombré Burgundy to Cream | Radiant Burgundy-to-Ivory Draped Caftan Portrait |
| Ombré Cream to Burgundy | Ivory to Burgundy Draped Caftan |
| Ombré Pink to Red | Reversed Pink-to-Red Gradient Couture Dress |
| Ombré Charcoal | Silver Gradient Caftan on Balcony |
| Satin Soft Pink / Hot Pink | Pastel Pink Effortless Elegance / Vivid Pink Kaftan Elegance |
| Satin Black and White | Effortlessly Elegant Maxi Dresses, cropped to each dress |
| Lace Black | Black Lace Kaftan by the Doorway, Sunlit Terrace Fashion Portrait |
| Lace White | Elegant White Satin Kaftan Portrait, White Lace Kaftans on Green Grass |

The bottom-left watermark is cropped out where that keeps the whole dress in frame. Otherwise it stays: it is FALONE's own logo, and it is never painted over. Swapping in clean copies later needs no code change.

## Identity

- **Base:** white `#FFFFFF` page, ink `#17130F` text, gold `#9A6B1F` for small accents and rules. The rest of the colour comes from the dresses.
- **Dress colours** are sampled from the photos and stored with each colour as `bg` (one or two stops) and `ink` (dark or white text). Each pair must reach 4.5:1 contrast along the whole area behind text.
- **Type (self-hosted):** Bodoni Moda for headings, echoing the logo's tall serif; Jost for body and buttons.
- **Logo:** until a logo file arrives, a typeset wordmark "FALONE Couture" with the line "Effortlessly Elegant", marked as a placeholder in the code. It is not redrawn or cut out of a photo.

## Pages

A shared header has the wordmark, Ombré, Satin, Lace, Shop all and the Bag with its count. On phones the links sit behind a Menu button. The footer has the collections, WhatsApp and Instagram placeholders, and the draft line.

### 1. Home, `/preview/falone/`

1. **Opening.** Full screen. The h1 is "Effortlessly Elegant". The three opening images change every 6 seconds, with the background changing to match. Buttons choose a dress and pause the rotation. "Shop the collections" goes to the shop.
2. **Three chapters**, each a full-screen section with a large photo, the name, one line of description, its colour swatches and a link to the dress:
   - **Ombré:** the background fades from purple through cream to rust as the section scrolls. Line: "Colour that moves when you do."
   - **Satin:** solid magenta, with one slow band of light crossing it on entry. Line: "One colour, all shine."
   - **Lace:** solid olive, with a black scalloped lace edge (our own SVG) along the bottom. Line: "Light, wide and made for sunshine."

   Choosing a swatch changes the photo and the section's colour in place.
3. **Shop by colour.** All 19 colours in a strip that scrolls sideways. Each links to its dress with that colour selected.
4. **How to order.** Three steps: "Pick your dress and colour", "Choose a size or send your measurements", "Order on WhatsApp or pay online".

### 2. Shop, `/preview/falone/shop/`

A grid with one card per colour (19), grouped by collection. Each card shows the photo, name, colour and, where it applies, "Made to order". Filters: collection, colour family, and Ready now or Made to order. Filters are kept in the URL, show a result count, and offer "Clear filters" when nothing matches.

### 3. Dress, `/preview/falone/ombre/`, `/satin/`, `/lace/`

- Photo gallery with thumbnails, arrow keys and swipe.
- Name, and the shape and detail lines from the range table.
- Swatches, as a labelled radio group. Choosing one swaps the photos, fades the page background to that colour and updates `?colour=<slug>`. An unknown or missing colour falls back to the first one.
- Size choice, required. "My measurements" reveals the three fields, each required when shown.
- Quantity from 1 to 5, and "Add to bag".
- Links to the other two collections.

### 4. Bag, `/preview/falone/bag/`

Lines show photo, dress, colour, size or measurements, and quantity, with change and remove. The same dress, colour and size merge into one line, capped at 5. Below are the number of pieces and "FALONE confirms the price and delivery with you". Two buttons:

- **Order on WhatsApp:** with a number set, opens `https://wa.me/<number>?text=<message>`. The number is empty in the mock, so it shows the finished message with a Copy button and "WhatsApp opens here once FALONE's number is added."
- **Pay online:** goes to the demo checkout.

An empty bag shows a link to the shop. The bag lives in `localStorage` under `falone-bag`. Corrupt data or blocked storage gives an empty bag that still works for that page view, with no error shown.

Message format:

```
Hello FALONE Couture, I'd like to order:
1 x Ombré kaftan, Purple, size M
1 x Lace kaftan, Black (made to order), my measurements: bust 98, hips 104, height 168 cm
Please confirm the price and delivery.
```

### 5. Demo checkout, `/preview/falone/checkout/`

A notice at the top reads "Demo checkout. No payment is taken and nothing you type is sent." It has name, phone and delivery town, then a choice of Mobile money or Card, neither of which asks for a number. "Place demo order" checks the fields, empties the bag and shows "This is where FALONE's customer sees their order confirmation" with the order summary, without an amount. An empty bag redirects to the bag page.

## Motion

Background colour changes take 600 ms. Photos cross-fade in 500 ms and text rises 16 px as it enters. The opening rotates, the Ombré fade follows the scroll, and the Satin light crosses once. All of it is CSS and IntersectionObserver with no libraries. Under `prefers-reduced-motion`, colours and photos change instantly, the opening does not rotate and the light band is off. Scrolling is never taken over.

## Structure

- `public/preview/falone/…/index.html`: seven pages (home, shop, three dresses, bag, checkout).
- `public/assets/preview/falone/data/catalogue.json`: the one source for names, sizes, colours, photos and `ready` or `made-to-order`. FALONE's real values go in here, and prices can be added as one field per dress later.
- `public/assets/preview/falone/js/`: `catalogue.js` (load and look up), `bag.js` (bag rules and storage), `message.js` (WhatsApp text), `theme.js` (page colour), and one small file per page.
- `public/assets/preview/falone/css/site.css`, `fonts/`, `img/`.
- `scripts/falone-pages.mjs` builds the HTML from the catalogue, so dresses and swatches are readable without JavaScript. A test fails if the built pages are out of date.
- `scripts/falone-assets.mjs` turns source photos into WebP at 640, 1200 and 2000 px wide. Source photos stay out of the repo.

Without JavaScript, the home, shop and dress pages show everything, and the bag page says ordering needs JavaScript.

## Testing

**Unit:** bag merging, quantity cap, piece count and corrupt storage; the exact WhatsApp message for ready, made-to-order and measured items; every catalogue colour has a photo, a status and a passing contrast pair; built pages are current.

**Browser (Chromium), at 375 and 1280 px:**
- Each page has one h1, no console errors, no sideways scroll and no serious axe findings. Pages are noindexed and absent from the sitemap.
- Choosing a swatch changes the photo, the background and the URL. Opening a colour link selects it.
- Size is required. "My measurements" requires its fields.
- The full path works: dress, bag, WhatsApp message; and dress, bag, demo checkout, confirmation.
- No request leaves the site at any point.
- No page or message contains "GH₵" or a price.
- Reduced motion stops the rotation. Keyboard alone can complete an order.
- "gpt" images appear only on made-to-order colours.

**Speed:** home page images load lazily after the opening; the opening image is under 300 KB on a phone.

WebKit does not run on this machine, so Safari is checked by hand on a phone before the client sees it.

## Needed from FALONE

None of these block the mock: WhatsApp number, logo file, photos without the watermark, real prices and sizes, collection names, Instagram handle, confirmation that the made-to-order colours can be made, and the models' permission to appear on a public site (needed before launch).

## Out of scope

Real payments, stock, accounts, delivery pricing, a back office, a custom domain and currency switching.

## Changes made while building

Where these differ from the sections above, these are what was built.

- The home opening uses three cut-out figures (rust, magenta, olive), each standing on a page flooded with its own colour.
- Photos are served at 640, 1200 and, where the source allows, 1800 px wide.
- The Ombré chapter fades from purple to rust as it scrolls, with a cream glow behind the photo, until the visitor picks a colour.
- `node scripts/falone-build.mjs` writes the seven pages from the catalogue.
