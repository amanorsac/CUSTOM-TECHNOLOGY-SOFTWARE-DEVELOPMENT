// The FALONE Couture draft's seven pages, rendered from its catalogue. falone-build.mjs writes them to disk.
const BASE = '/preview/falone';
const ASSETS = '/assets/preview/falone';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const label = (c) => (c.status === 'ready' ? 'Ready now' : 'Made to order');
const note = (c) => (c.status === 'ready' ? 'Ready now' : 'Made to order, colour preview');
const vars = (c) => `--bg:${c.bg};--ink:${c.ink};--fade:${c.fade}`;

export function renderPages(cat, manifest) {
  const photo = (p, sizes, { eager = false, alt = p.alt } = {}) => {
    const { widths } = manifest[p.id];
    const src = (w) => `${ASSETS}/img/${p.id}-${w}.webp`;
    return `<img src="${src(widths[0])}" srcset="${widths.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${widths[0]}" height="${Math.round(widths[0] * 1.5)}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  };
  const dot = (d, c) => `<span class="dot dot-${d.slug}" style="${vars(c)}" aria-hidden="true"></span>`;
  const first = (d) => d.colours.find((c) => c.slug === d.cut.colour);
  // What the scripts need: the catalogue plus each photo's widths.
  const widths = Object.fromEntries(Object.entries(manifest).filter(([, m]) => m.widths).map(([k, m]) => [k, m.widths]));
  const data = JSON.stringify({ ...cat, widths }).replace(/</g, '\\u003c');

  const page = ({ title, desc, script, main, bodyClass, style = '' }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%239C1F57'/%3E%3Ctext x='16' y='24' font-family='Georgia,serif' font-size='23' text-anchor='middle' fill='white'%3EF%3C/text%3E%3C/svg%3E">
<link rel="preload" href="${ASSETS}/fonts/bodoni-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ASSETS}/css/site.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/json" id="falone-data">${data}</script>
<script type="module" src="${ASSETS}/js/${script}.js"></script>
</head>
<body class="${bodyClass}"${style ? ` style="${style}"` : ''} data-whatsapp="">
<a class="skip" href="#main">Skip to content</a>
<p class="draftbar">Concept for FALONE Couture · prepared by CTSD · not yet published</p>
<header class="top">
  <!-- Placeholder wordmark: replace with FALONE's logo file when it arrives. -->
  <a class="mark" href="${BASE}/" aria-label="FALONE Couture, home">FALONE <i>Couture</i></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">
    ${cat.dresses.map((d) => `<a href="${BASE}/${d.slug}/">${d.name}</a>`).join('\n    ')}
    <a href="${BASE}/shop/">Shop all</a>
  </nav>
  <a class="baglink" href="${BASE}/bag/">Bag <span data-bag-count>0</span></a>
</header>
<main id="main" tabindex="-1">
${main}
</main>
<footer class="foot">
  <p class="mark">FALONE <i>Couture</i></p>
  <p class="foot-line">Effortlessly Elegant</p>
  <ul>
    ${cat.dresses.map((d) => `<li><a href="${BASE}/${d.slug}/">${d.name}</a></li>`).join('\n    ')}
    <li><a href="${BASE}/shop/">Shop all</a></li>
  </ul>
  <p class="foot-note" data-placeholder>WhatsApp and Instagram links go here once FALONE confirms them.</p>
  <p class="foot-note">Draft by CTSD · Not yet published</p>
</footer>
</body>
</html>
`;

  // ---- Home ----
  const figure = (d, i) => {
    const [small, large] = manifest[d.cut.id].heights;
    const src = (h) => `${ASSETS}/img/${d.cut.id}-${h[0]}.webp`;
    return `<img class="fig fig-${d.slug}${i ? '' : ' on'}" data-fig src="${src(small)}" srcset="${src(small)} ${small[1]}w, ${src(large)} ${large[1]}w" sizes="(max-width: 800px) 70vw, 40vw" width="${small[1]}" height="${small[2]}" alt="${esc(first(d).photos[0].alt)}"${i ? ' aria-hidden="true"' : ' fetchpriority="high"'} decoding="async">`;
  };
  // Which colour each chapter opens on.
  const opens = { ombre: 'purple', satin: 'magenta', lace: 'olive' };
  const chapter = (d) => {
    const c = d.colours.find((x) => x.slug === opens[d.slug]);
    return `<section class="chapter chapter-${d.slug}" data-dress="${d.slug}" style="${vars(c)}" aria-labelledby="h-${d.slug}">
  <div class="chapter-photo">${photo(c.photos[0], '(max-width: 800px) 100vw, 50vw')}</div>
  <div class="chapter-text rise">
    <h2 id="h-${d.slug}">${d.name}</h2>
    <p class="chapter-line">${d.line}</p>
    <p>${d.shape} ${d.detail}</p>
    <div class="swatches" role="group" aria-label="${d.name} colours">
      ${d.colours.map((x) => `<button type="button" data-set="${x.slug}" aria-pressed="${x === c}" aria-label="${x.name}, ${label(x).toLowerCase()}">${dot(d, x)}</button>`).join('\n      ')}
    </div>
    <p class="now" role="status"><b data-name>${c.name}</b> <span data-status>${note(c)}</span></p>
    <a class="btn" data-link href="${BASE}/${d.slug}/?colour=${c.slug}">See the ${d.name} kaftan</a>
  </div>${d.slug === 'lace' ? '\n  <div class="lace-edge" aria-hidden="true"></div>' : ''}
</section>`;
  };
  const home = page({
    title: 'FALONE Couture: Effortlessly Elegant', desc: 'Kaftans in three collections: Ombré, Satin and Lace.', script: 'home', bodyClass: 'home',
    main: `<section class="open" aria-labelledby="open-h" style="${vars(first(cat.dresses[0]))}">
  ${cat.dresses.map((d, i) => `<div class="flood${i ? '' : ' on'}" data-flood style="${vars(first(d))}"></div>`).join('\n  ')}
  <h1 id="open-h"><span>Effortlessly</span> <span>Elegant</span></h1>
  <div class="figs">
    ${cat.dresses.map(figure).join('\n    ')}
  </div>
  <div class="open-bar">
    <a class="btn" href="${BASE}/shop/">Shop the collections</a>
    <div class="picks" role="group" aria-label="Choose a dress">
      ${cat.dresses.map((d, i) => `<button type="button" data-pick aria-pressed="${!i}">${d.name}</button>`).join('\n      ')}
      <button type="button" class="pause" data-pause>Pause</button>
    </div>
  </div>
</section>
${cat.dresses.map(chapter).join('\n')}
<section class="strip" aria-labelledby="strip-h">
  <h2 id="strip-h" class="rise">Shop by colour</h2>
  <ul class="bars">
    ${cat.dresses.flatMap((d) => d.colours.map((c) => `<li class="bar bar-${d.slug}" style="${vars(c)}"><a href="${BASE}/${d.slug}/?colour=${c.slug}">${photo(c.photos[0], '320px', { alt: '' })}<span><b>${c.name}</b> ${d.name}${c.status === 'ready' ? '' : ' <small>Colour preview</small>'}</span></a></li>`)).join('\n    ')}
  </ul>
</section>
<section class="how" aria-labelledby="how-h">
  <h2 id="how-h" class="rise">How to order</h2>
  <ol>
    <li class="rise"><h3>Pick your dress and colour</h3><p>Some colours are ready now. The rest are made to order.</p></li>
    <li class="rise"><h3>Choose a size or send your measurements</h3><p>For made-to-order colours you can give your bust, hips and height.</p></li>
    <li class="rise"><h3>Order on WhatsApp or pay online</h3><p>FALONE confirms the price and delivery with you.</p></li>
  </ol>
</section>`,
  });

  // ---- Shop ----
  const families = [...new Set(cat.dresses.flatMap((d) => d.colours.map((c) => c.family)))].sort();
  const radios = (name, items) => items.map(([v, t], i) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('\n    ');
  const shop = page({
    title: 'Shop all: FALONE Couture', desc: 'Every FALONE Couture kaftan and colour.', script: 'shop', bodyClass: 'shop',
    main: `<h1 class="page-h">Shop all</h1>
<form class="filters" data-filters>
  <fieldset><legend>Collection</legend>
    ${radios('collection', [['', 'All'], ...cat.dresses.map((d) => [d.slug, d.name])])}
  </fieldset>
  <fieldset><legend>Availability</legend>
    ${radios('status', [['', 'All'], ['ready', 'Ready now'], ['made-to-order', 'Made to order']])}
  </fieldset>
  <label class="pick">Colour <select name="family"><option value="">All colours</option>${families.map((f) => `<option>${f}</option>`).join('')}</select></label>
  <p class="count" role="status" data-count></p>
</form>
${cat.dresses.map((d) => `<section class="rack" data-rack="${d.slug}" aria-labelledby="r-${d.slug}">
  <h2 id="r-${d.slug}">${d.name}</h2>
  <p class="rack-line">${d.shape}</p>
  <ul class="cards">
    ${d.colours.map((c) => `<li class="card" data-status="${c.status}" data-family="${c.family}" style="${vars(c)}"><a href="${BASE}/${d.slug}/?colour=${c.slug}">${photo(c.photos[0], '(max-width: 600px) 46vw, (max-width: 1000px) 30vw, 23vw')}<span class="card-t"><b>${c.name}</b><span>${note(c)}</span></span></a></li>`).join('\n    ')}
  </ul>
</section>`).join('\n')}
<div class="none" data-none hidden><p>No kaftan matches those filters.</p><button class="btn" type="button" data-clear>Clear filters</button></div>`,
  });

  // ---- Dresses ----
  const error = (k) => `<p class="err" id="${k}-err" data-err="${k}" hidden></p>`;
  const dress = (d) => {
    const c = d.colours[0];
    return page({
      title: `${d.name} kaftan: FALONE Couture`, desc: `${d.shape} ${d.detail}`, script: 'dress', bodyClass: `dress dress-${d.slug}`, style: vars(c),
      main: `<article class="piece" data-dress="${d.slug}">
  <section class="gallery" aria-label="Photos">
    <div class="stage" data-stage tabindex="0" role="group" aria-label="Photo viewer. Use the left and right arrow keys.">${photo(c.photos[0], '(max-width: 800px) 92vw, 44vw', { eager: true })}</div>
    <div class="thumbs" data-thumbs></div>
  </section>
  <div class="buy">
    <h1>${d.name} kaftan</h1>
    <p class="now" role="status"><b data-name>${c.name}</b> <span data-status>${label(c)}</span></p>
    <p>${d.shape} ${d.detail}</p>
    <form class="needs-js" data-buy novalidate>
      <fieldset class="field"><legend>Colour</legend>
        <div class="swatches">
        ${d.colours.map((x, i) => `<label title="${x.name}"><input type="radio" name="colour" value="${x.slug}"${i ? '' : ' checked'}><span class="sr">${x.name}, ${label(x).toLowerCase()}</span>${dot(d, x)}</label>`).join('\n        ')}
        </div>
        <p class="hint" data-preview-note hidden>Colour preview. The finished fabric may look slightly different.</p>
      </fieldset>
      <fieldset class="field" aria-describedby="size-hint size-err"><legend>Size</legend>
        <div class="sizes">
        ${cat.sizes.map((s) => `<label class="chip"><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join('\n        ')}
        <label class="chip" data-custom hidden><input type="radio" name="size" value="custom"><span>My measurements</span></label>
        </div>
        <p class="hint" id="size-hint">Sample sizes. FALONE will confirm the real size range.</p>
        ${error('size')}
      </fieldset>
      <fieldset class="field measures" data-measures hidden><legend>Your measurements, in cm</legend>
        ${[['bust', 'Bust'], ['hips', 'Hips'], ['height', 'Height']].map(([k, t]) => `<label>${t}<input type="text" inputmode="decimal" name="${k}" autocomplete="off" aria-describedby="${k}-err"></label>${error(k)}`).join('\n        ')}
      </fieldset>
      <label class="pick">Quantity <select name="qty">${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join('')}</select></label>
      <button class="btn big" type="submit">Add to bag</button>
      <p class="added" role="status" data-added></p>
    </form>
    <noscript><p>Choosing a colour and ordering need JavaScript. Every colour is shown below.</p></noscript>
  </div>
</article>
<noscript><ul class="cards plain">${d.colours.map((x) => `<li class="card" style="${vars(x)}">${photo(x.photos[0], '30vw')}<span class="card-t"><b>${x.name}</b><span>${note(x)}</span></span></li>`).join('')}</ul></noscript>
<section class="others" aria-labelledby="others-h">
  <h2 id="others-h">The other collections</h2>
  <ul>
    ${cat.dresses.filter((o) => o !== d).map((o) => `<li style="${vars(first(o))}"><a href="${BASE}/${o.slug}/?colour=${first(o).slug}">${photo(first(o).photos[0], '(max-width: 800px) 40vw, 20vw', { alt: '' })}<span><b>${o.name}</b> ${o.line}</span></a></li>`).join('\n    ')}
  </ul>
</section>`,
    });
  };

  // ---- Bag and checkout: filled in by their scripts ----
  const noscript = `<noscript><p>Ordering needs JavaScript. Please turn it on, or browse the <a href="${BASE}/shop/">shop</a>.</p></noscript>`;
  const bag = page({
    title: 'Your bag: FALONE Couture', desc: 'The pieces in your bag.', script: 'bag-page', bodyClass: 'bagpage',
    main: `<h1 class="page-h">Your bag</h1>
${noscript}
<p class="sr" role="status" data-say></p>
<div data-empty hidden><p>Your bag is empty.</p><a class="btn" href="${BASE}/shop/">Shop the collections</a></div>
<div class="bag" data-full hidden>
  <ul class="lines" data-lines></ul>
  <aside class="order" aria-label="Order">
    <p class="pieces" data-pieces></p>
    <p>FALONE confirms the price and delivery with you.</p>
    <button class="btn big" type="button" data-wa>Order on WhatsApp</button>
    <a class="btn big ghost" href="${BASE}/checkout/">Pay online</a>
    <div class="msg" data-msg hidden>
      <h2 tabindex="-1" data-msg-h>Your message</h2>
      <pre data-text></pre>
      <button class="btn" type="button" data-copy>Copy message</button>
      <p class="hint" data-placeholder>WhatsApp opens here once FALONE's number is added.</p>
    </div>
  </aside>
</div>`,
  });
  const field = (k, t, ac, type = 'text') => `<label>${t}<input type="${type}" name="${k}" autocomplete="${ac}" aria-describedby="${k}-err"></label>${error(k)}`;
  const checkout = page({
    title: 'Demo checkout: FALONE Couture', desc: 'A demonstration of paying online. No payment is taken.', script: 'checkout', bodyClass: 'bagpage',
    main: `<h1 class="page-h" tabindex="-1" data-h>Checkout</h1>
${noscript}
<p class="demo"><b>Demo checkout.</b> No payment is taken and nothing you type is sent.</p>
<div class="bag" data-form-wrap hidden>
  <form class="pay" data-pay novalidate>
    ${field('name', 'Full name', 'name')}
    ${field('phone', 'Phone', 'tel', 'tel')}
    ${field('town', 'Delivery town', 'address-level2')}
    <fieldset class="field"><legend>How would you pay?</legend>
      <label class="chip"><input type="radio" name="method" value="Mobile money" checked><span>Mobile money</span></label>
      <label class="chip"><input type="radio" name="method" value="Card"><span>Card</span></label>
      <p class="hint">In the real store, the payment company's own secure page opens here.</p>
    </fieldset>
    <button class="btn big" type="submit">Place demo order</button>
  </form>
  <aside class="order" aria-labelledby="sum-h"><h2 id="sum-h">Your order</h2><ul data-summary></ul><p>FALONE confirms the price and delivery with you.</p></aside>
</div>
<section class="done" data-done hidden>
  <p class="done-line">This is where FALONE's customer sees their order confirmation.</p>
  <ul data-done-list></ul>
  <p data-done-to></p>
  <a class="btn" href="${BASE}/">Back to the home page</a>
</section>`,
  });

  const dir = 'public/preview/falone';
  return {
    [`${dir}/index.html`]: home,
    [`${dir}/shop/index.html`]: shop,
    ...Object.fromEntries(cat.dresses.map((d) => [`${dir}/${d.slug}/index.html`, dress(d)])),
    [`${dir}/bag/index.html`]: bag,
    [`${dir}/checkout/index.html`]: checkout,
  };
}
