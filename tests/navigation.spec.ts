import { expect, test } from '@playwright/test';

test('deployment output serves every site area and streaming media without source files', async ({ request }) => {
  for (const url of ['/', '/tools/', '/card/', '/generated/services.js', '/generated/services.css', '/visions/lake.webp', '/grotesk.woff2']) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
  const film = await request.get('/Afterform-Launch.mp4', { headers: { Range: 'bytes=0-15' } });
  expect(film.status()).toBe(206);
  expect((await film.body()).length).toBe(16);
  for (const url of ['/package.json', '/src/main.tsx', '/scripts/serve.mjs', '/.git/config']) {
    expect((await request.get(url)).status(), url).toBe(404);
  }
});

test('home goes straight to the frame grid; every discipline opens and returns', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#studio');
  await expect(page.getByRole('link', { name: 'Explore Launch films', exact: true })).toBeVisible();
  await expect(page.locator('#homepage .sequence')).toHaveCount(0);
  const home = await page.locator('#openingShot').boundingBox();
  expect(home?.height).toBe(900);
  await expect(page.locator('.dynamic-frame')).toHaveCount(9);
  for (const [tile, heading] of [['Launch films', 'Launch films'], ['Web design', 'Web design'], ['Development', 'Development'], ['Art direction', 'Art direction'], ['Interaction', 'Interaction'], ['Studio', 'The studio']]) {
    await page.getByRole('link', { name: `Explore ${tile}`, exact: true }).click();
    await expect(page.locator('#detail-root')).toBeVisible();
    await expect(page.locator('#homepage')).toBeHidden();
    await expect(page.getByRole('heading', { name: heading, exact: true, level: 1 })).toBeVisible();
    await page.getByRole('link', { name: '← All disciplines', exact: true }).click();
    await expect(page.locator('#homepage')).toBeVisible();
    await expect(page.locator('#detail-root')).toBeHidden();
  }
  await page.screenshot({ path: '../AFTERFORM-desktop.png', fullPage: true });
  expect(errors).toEqual([]);
});

test('launch films play in a dialog, then browser history and enquiry still work', async ({ page }) => {
  await page.goto('/#studio');
  await page.getByRole('link', { name: 'Explore Launch films', exact: true }).click();
  await page.getByRole('button', { name: 'Play Nothing Headphone (1)', exact: true }).click();
  await expect(page.locator('#popup')).toBeVisible();
  await expect(page.locator('#popup video')).toHaveAttribute('src', 'film1.mp4');
  await page.keyboard.press('Escape');
  await expect(page.locator('#popup')).toBeHidden();
  await page.goBack();
  await expect(page.locator('#homepage')).toBeVisible();
  await page.goForward();
  await expect(page.getByRole('heading', { name: 'Launch films', exact: true })).toBeVisible();
  await page.locator('.detail-close button').click();
  await expect(page.getByRole('dialog', { name: 'Contact Afterform' })).toBeVisible();
});

test('Motion owns the original sequence and cleans it up when leaving', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#studio');
  await page.getByRole('link', { name: 'Explore Motion', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Motion', exact: true })).toBeVisible();
  await expect(page.locator('#motionSequenceRoot .sequence')).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, 1700));
  await expect(page.locator('.sequence')).toBeVisible();
  await expect.poll(() => page.locator('.sequence').evaluate(element => getComputedStyle(element).visibility)).toBe('visible');
  await page.screenshot({ path: '../AFTERFORM-motion.png' });
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#motionSequenceRoot')!.clientHeight));
  await expect(page.getByRole('heading', { name: 'A different point of view.' })).toBeVisible();
  await page.getByRole('link', { name: '← Explore all disciplines', exact: true }).click();
  await expect(page.locator('.sequence')).toHaveCount(0);
  await expect(page.locator('#studio')).toBeVisible();
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1024]) {
  test(`layout and service navigation fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/#studio');
    await expect(page.getByRole('link', { name: 'Explore Development', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link', { name: 'Explore Development', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Development', exact: true, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 390) await page.screenshot({ path: '../AFTERFORM-mobile.png', fullPage: true });
  });
}

test('reduced motion shows the complete study without scroll animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#motion');
  await expect(page.getByRole('heading', { name: 'Motion', exact: true })).toBeVisible();
  await expect(page.locator('.sequence article')).toHaveCount(3);
  expect(await page.locator('.sequence').evaluate(element => getComputedStyle(element).position)).not.toBe('sticky');
  await expect(page.getByText('At first, the lake is still.', { exact: true })).toBeVisible();
});

test('the hovered frame expands, all images load, and touch needs only one tap', async ({ page, browser }) => {
  const failed: string[] = [];
  page.on('response', response => { if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1')) failed.push(response.url()); });
  await page.goto('/#studio');
  const film = page.getByRole('link', { name: 'Explore Launch films', exact: true });
  const before = (await film.boundingBox())!.width;
  await film.hover();
  await expect.poll(async () => (await film.boundingBox())!.width).toBeGreaterThan(before * 1.3);
  await expect.poll(() => page.locator('.dynamic-frame img').evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  await page.locator('.dynamic-frames').screenshot({ path: '../AFTERFORM-grid.png' });
  const touch = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobile = await touch.newPage();
  await mobile.goto('http://127.0.0.1:4176/#studio');
  await mobile.getByRole('link', { name: 'Explore Web design', exact: true }).tap();
  await expect(mobile.getByRole('heading', { level: 1, name: 'Web design', exact: true })).toBeVisible();
  await touch.close();
  expect(failed).toEqual([]);
});
