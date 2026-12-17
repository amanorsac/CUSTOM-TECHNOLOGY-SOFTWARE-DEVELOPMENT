import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const F = '/preview/falone';
const PAGES = ['/', '/shop/', '/ombre/', '/satin/', '/lace/', '/bag/', '/checkout/'];
const BAG = JSON.stringify([
  { dress: 'ombre', colour: 'purple', size: 'M', measurements: null, qty: 1 },
  { dress: 'lace', colour: 'black', size: 'custom', measurements: { bust: 98, hips: 104, height: 168 }, qty: 2 },
]);
const withBag = (page, value = BAG) => page.addInitScript((v) => { if (!sessionStorage.seeded) { localStorage.setItem('falone-bag', v); sessionStorage.seeded = 1; } }, value);

// Fails the test on console errors, or on any request that leaves the site or writes.
function watch(page) {
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(String(e)));
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (u.protocol.startsWith('http') && (u.hostname !== 'localhost' || r.method() !== 'GET')) problems.push(`${r.method()} ${r.url()}`);
  });
  return problems;
}

test.describe('FALONE Couture draft', () => {
  for (const width of [320, 375, 1280]) {
    for (const path of PAGES) {
      test(`${path} is sound at ${width}px`, async ({ page }) => {
        const problems = watch(page);
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize({ width, height: 800 });
        await withBag(page);
        const res = await page.goto(F + path);
        expect(res.status()).toBe(200);
        expect(res.headers()['x-robots-tag']).toBe('noindex, nofollow');
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('.draftbar')).toContainText('not yet published');
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
        expect(await page.locator('body').innerText()).not.toMatch(/GH₵|\bGHS\b|subtotal/i);
        const axe = await new AxeBuilder({ page }).analyze();
        expect(axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact)).map((v) => [v.id, v.nodes.map((n) => n.target + ' ' + n.any[0]?.message)])).toEqual([]);
        expect(problems).toEqual([]);
      });
    }
  }

  test('is not in the sitemap', async ({ request }) => {
    expect(await (await request.get('/sitemap.xml')).text()).not.toContain('falone');
  });

  test('every colour reads clearly on its dress page', async ({ page }) => {
    test.setTimeout(120000); // 19 contrast scans
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const d of ['ombre', 'satin', 'lace']) {
      await page.goto(`${F}/${d}/`);
      for (const r of await page.locator('[name="colour"]').all()) {
        await r.check();
        const axe = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
        expect(axe.violations.flatMap((v) => v.nodes.map((n) => `${d} ${n.target} ${n.any[0]?.message}`))).toEqual([]);
      }
    }
  });

  test('the opening changes dress, and stays put once someone chooses', async ({ page }) => {
    await page.clock.install();
    await page.goto(F + '/');
    const picks = page.locator('[data-pick]');
    await expect(picks.nth(0)).toHaveAttribute('aria-pressed', 'true');
    await page.clock.runFor(6100);
    await expect(picks.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await picks.nth(2).click();
    await expect(page.locator('[data-pause]')).toHaveText('Play');
    await page.clock.runFor(13000);
    await expect(picks.nth(2)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.fig.on')).toHaveClass(/fig-lace/);
  });

  test('nothing covers the opening headline', async ({ page }) => {
    for (const width of [320, 360, 390, 820, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 860 });
      await page.goto(F + '/');
      const box = (s) => page.locator(s).boundingBox();
      const head = await box('.open h1 span:first-child');
      const top = await box('.top');
      expect(top.y + top.height, `header at ${width}`).toBeLessThanOrEqual(head.y + 4);
      expect((await box('.draftbar')).height, `draft bar at ${width}`).toBeLessThanOrEqual(36);
      if (width > 800) for (const i of [0, 1, 2]) {
        await page.locator('[data-pick]').nth(i).click();
        await page.waitForTimeout(1300);
        const fig = await box('.fig.on'); // the rust figure's shoulder and olive's hand reach past the word only below or beside it
        const last = await page.evaluate(() => { const t = document.querySelector('.open h1 span').firstChild; const g = document.createRange(); g.setStart(t, t.length - 1); g.setEnd(t, t.length); const b = g.getBoundingClientRect(); return { x: b.right, y: b.top + b.height * 0.55 }; });
        const alpha = await page.evaluate(async ({ x, y, f }) => { const im = document.querySelector('.fig.on'); const c = Object.assign(document.createElement('canvas'), { width: im.naturalWidth, height: im.naturalHeight }); const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData((x - f.x) / f.width * c.width, (y - f.y) / f.height * c.height, 1, 1).data[3]; }, { x: last.x - 12, y: last.y, f: { x: fig.x, y: fig.y, width: fig.width, height: fig.height } });
        expect(alpha, `the final letter at ${width}, dress ${i}`).toBeLessThan(128);
      }
    }
  });

  test('reduced motion: the opening does not rotate and everything is visible', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.clock.install();
    await page.goto(F + '/');
    await page.clock.runFor(13000);
    await expect(page.locator('[data-pick]').nth(0)).toHaveAttribute('aria-pressed', 'true');
    for (const o of await page.locator('.rise').evaluateAll((l) => l.map((e) => getComputedStyle(e).opacity))) expect(o).toBe('1');
  });

  test('a home swatch changes the photo, the flood and the link', async ({ page }) => {
    await page.goto(F + '/');
    const c = page.locator('.chapter-satin');
    await c.getByRole('button', { name: /^Sky Blue/ }).click();
    await expect(c.locator('[data-name]')).toHaveText('Sky Blue');
    await expect(c.locator('.chapter-photo img')).toHaveAttribute('src', /satin-sky-1/);
    await expect(c).toHaveCSS('background-color', 'rgb(125, 178, 232)');
    await expect(c.locator('[data-link]')).toHaveAttribute('href', `${F}/satin/?colour=sky-blue`);
  });

  test('the shop filters, keeps them in the URL, and clears', async ({ page }) => {
    await page.goto(F + '/shop/');
    await expect(page.locator('[data-count]')).toHaveText('19 pieces');
    await page.getByRole('radio', { name: 'Ready now' }).check();
    await expect(page.locator('[data-count]')).toHaveText('6 pieces');
    await page.getByRole('radio', { name: 'Lace' }).check();
    await page.getByLabel('Colour').selectOption('Green');
    await expect(page.locator('.card:visible')).toHaveCount(1);
    await page.reload();
    await expect(page.locator('[data-count]')).toHaveText('1 piece');
    await page.getByLabel('Colour').selectOption('Purple');
    await expect(page.locator('[data-none]')).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(page.locator('[data-count]')).toHaveText('19 pieces');
    expect(new URL(page.url()).search).toBe('');
    await page.goto(F + '/shop/?family=Tartan&status=x');
    await expect(page.locator('[data-count]')).toHaveText('19 pieces');
  });

  test('a colour link opens that colour; an unknown one opens the first', async ({ page }) => {
    await page.goto(F + '/satin/?colour=hot-pink');
    await expect(page.locator('.buy [data-name]')).toHaveText('Hot Pink');
    await expect(page.locator('[data-status]')).toHaveText('Made to order');
    await expect(page.locator('[data-preview-note]')).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(207, 18, 106)');
    await page.goto(F + '/satin/?colour=tartan');
    await expect(page.locator('.buy [data-name]')).toHaveText('Sky Blue');
    await expect(page.locator('[data-preview-note]')).toBeHidden();
  });

  test('photos change with arrow keys and thumbnails', async ({ page }) => {
    await page.goto(F + '/ombre/');
    const img = page.locator('[data-stage] img');
    await page.locator('[data-stage]').focus();
    await page.keyboard.press('ArrowRight');
    await expect(img).toHaveAttribute('src', /ombre-purple-2/);
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft');
    await expect(img).toHaveAttribute('src', /ombre-pair/);
    await page.getByRole('button', { name: 'Photo 1 of 4' }).click();
    await expect(img).toHaveAttribute('src', /ombre-purple-1/);
  });

  test('size is required, and "My measurements" needs all three', async ({ page }) => {
    await page.goto(F + '/lace/?colour=black');
    await page.getByRole('button', { name: 'Add to bag' }).click();
    await expect(page.locator('[data-err="size"]')).toHaveText('Choose a size.');
    await page.getByRole('radio', { name: 'My measurements' }).check();
    await page.getByLabel('Bust').fill('98');
    await page.getByLabel('Hips').fill('9');
    await page.getByRole('button', { name: 'Add to bag' }).click();
    await expect(page.locator('[data-err="bust"]')).toBeHidden();
    await expect(page.locator('[data-err="hips"]')).toContainText('between 60 and 200');
    await expect(page.getByLabel('Hips')).toBeFocused();
    await expect(page.locator('[data-bag-count]')).toHaveText('0');
    // Ready colours come in set sizes only.
    await page.getByRole('radio', { name: 'Olive, ready now' }).check();
    await expect(page.getByRole('radio', { name: 'My measurements' })).toBeHidden();
    await expect(page.locator('[data-measures]')).toBeHidden();
  });

  test('order on WhatsApp, with the keyboard alone', async ({ page }) => {
    const problems = watch(page);
    await page.goto(F + '/ombre/');
    await page.getByRole('radio', { name: 'Purple, ready now' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('.buy [data-name]')).toHaveText('Rust');
    await page.keyboard.press('Tab'); await page.keyboard.press('Space'); await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
    await expect(page.locator('[data-added]')).toContainText('Ombré in Rust added.');
    // Safari skips links on Tab unless the visitor turns that on, so focus the link directly.
    await page.getByRole('link', { name: 'View bag' }).focus(); await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/bag\/$/);
    await page.getByRole('button', { name: 'Order on WhatsApp' }).press('Enter');
    await expect(page.locator('[data-text]')).toHaveText("Hello FALONE Couture, I'd like to order:\n1 x Ombré kaftan, Rust, size M\nPlease confirm the price and delivery.", { useInnerText: true });
    await expect(page.getByRole('heading', { name: 'Your message' })).toBeFocused();
    expect(problems).toEqual([]);
  });

  test('with a number set, WhatsApp opens with the message', async ({ page, context }) => {
    await withBag(page);
    await context.route('https://wa.me/**', (r) => r.fulfill({ body: 'ok' }));
    await page.goto(F + '/bag/');
    await page.evaluate(() => { document.body.dataset.whatsapp = '233200000000'; });
    const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('button', { name: 'Order on WhatsApp' }).click()]);
    expect(decodeURIComponent(popup.url())).toContain('wa.me/233200000000?text=Hello FALONE Couture');
  });

  test('the bag changes, empties and survives bad data', async ({ page }) => {
    await withBag(page);
    await page.goto(F + '/bag/');
    await expect(page.locator('[data-pieces]')).toHaveText('3 pieces');
    await page.getByLabel('Quantity, Lace kaftan, Black').selectOption('5');
    await expect(page.locator('[data-pieces]')).toHaveText('6 pieces');
    await page.getByRole('button', { name: 'Remove Ombré kaftan, Purple' }).click();
    await page.getByRole('button', { name: 'Remove Lace kaftan, Black' }).click();
    await expect(page.getByText('Your bag is empty.')).toBeVisible();
    await expect(page.locator('main').getByRole('link', { name: 'Shop the collections' })).toBeFocused();
    await page.evaluate(() => localStorage.setItem('falone-bag', '{oops'));
    await page.reload();
    await expect(page.getByText('Your bag is empty.')).toBeVisible();
  });

  test('the demo checkout checks the form, confirms and takes nothing', async ({ page }) => {
    const problems = watch(page);
    await withBag(page);
    await page.goto(F + '/bag/');
    await page.getByRole('link', { name: 'Pay online' }).click();
    await expect(page.locator('.demo')).toContainText('No payment is taken');
    await page.getByRole('button', { name: 'Place demo order' }).click();
    await expect(page.getByLabel('Full name')).toBeFocused();
    await page.getByLabel('Full name').fill('Test Customer');
    await page.getByLabel('Phone').fill('020 000 0000');
    await page.getByLabel('Delivery town').fill('Accra');
    await page.getByRole('radio', { name: 'Card' }).check();
    await expect(page.locator('input[autocomplete^="cc-"]')).toHaveCount(0);
    await page.getByRole('button', { name: 'Place demo order' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you' })).toBeFocused();
    await expect(page.locator('[data-done-to]')).toContainText('No payment was taken.');
    await expect(page.locator('[data-bag-count]')).toHaveText('0');
    expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('Test Customer');
    expect(problems).toEqual([]);
  });

  test('going Back with "My measurements" chosen still shows the fields', async ({ page }) => {
    await page.route('**/preview/falone/**', async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, headers: { ...res.headers(), 'cache-control': 'no-store' } }); });
    await page.goto(F + '/lace/?colour=black');
    await page.getByRole('radio', { name: 'My measurements' }).check();
    await page.goto(F + '/shop/');
    await page.goBack();
    const chosen = await page.getByRole('radio', { name: 'My measurements' }).isChecked();
    await expect(page.locator('[data-measures]')).toBeVisible({ visible: chosen });
    await page.getByRole('button', { name: 'Add to bag' }).click();
    await expect(page.locator(chosen ? '[data-err="bust"]' : '[data-err="size"]')).toBeVisible();
  });

  test('a filled button shows its focus ring', async ({ page }) => {
    await page.goto(F + '/ombre/');
    await page.locator('[name="qty"]').focus();
    await page.keyboard.press('Tab');
    const b = page.getByRole('button', { name: 'Add to bag' });
    await expect(b).toBeFocused();
    const [ring, bg] = await b.evaluate((e) => [getComputedStyle(e).outlineColor, getComputedStyle(document.body).backgroundColor]);
    expect(ring).not.toBe(bg);
  });

  test('the bag says when a piece is at its limit', async ({ page }) => {
    await page.goto(F + '/ombre/');
    await page.getByRole('radio', { name: 'M', exact: true }).check();
    await page.getByLabel('Quantity').selectOption('5');
    await page.getByRole('button', { name: 'Add to bag' }).click();
    await expect(page.locator('[data-added]')).toContainText('added.');
    await page.getByRole('button', { name: 'Add to bag' }).click();
    await expect(page.locator('[data-added]')).toContainText('the most you can add');
  });

  test('the checkout follows a bag changed in another tab', async ({ page, context }) => {
    await page.goto(F + '/bag/');
    await page.evaluate((v) => localStorage.setItem('falone-bag', v), BAG);
    await page.goto(F + '/checkout/');
    await expect(page.locator('[data-summary] li')).toHaveCount(2);
    const other = await context.newPage();
    await other.goto(F + '/bag/');
    await other.getByRole('button', { name: 'Remove Lace kaftan, Black' }).click();
    await expect(page.locator('[data-summary] li')).toHaveCount(1);
  });

  test('photos made as colour previews say so in the shop and on the home page', async ({ page }) => {
    await page.goto(F + '/shop/');
    await expect(page.locator('.card[data-status="made-to-order"]', { hasText: 'colour preview' })).toHaveCount(13);
    await page.goto(F + '/');
    await expect(page.locator('.bar', { hasText: 'Colour preview' })).toHaveCount(13);
    await page.locator('.chapter-satin').getByRole('button', { name: /^Black/ }).click();
    await expect(page.locator('.chapter-satin [data-status]')).toHaveText('Made to order, colour preview');
  });

  test('an empty bag cannot reach the checkout', async ({ page }) => {
    await page.goto(F + '/checkout/');
    await expect(page).toHaveURL(/\/bag\/$/);
  });

  test('the phone menu opens and closes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(F + '/');
    const menu = page.getByRole('button', { name: 'Menu' });
    await menu.click();
    await expect(page.locator('#nav')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#nav')).toBeHidden();
    await expect(menu).toBeFocused();
  });

  test('without JavaScript every dress and colour is still shown', async ({ browser, baseURL }) => {
    const page = await (await browser.newContext({ javaScriptEnabled: false, baseURL })).newPage();
    await page.goto(F + '/shop/');
    await expect(page.locator('.card')).toHaveCount(19);
    await page.goto(F + '/ombre/');
    await expect(page.locator('.card')).toHaveCount(9);
    await page.goto(F + '/bag/');
    await expect(page.locator('main noscript p')).toBeVisible();
  });
});
