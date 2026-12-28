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

test('daylight artwork follows the saved theme across the site', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('#theme-switch').click()
  await expect(page.locator('#sky .range i').first()).toHaveCSS('background-image', /dawn\.webp/)
  for (const path of ['/tools/', '/card/', '/']) {
    await page.goto(path)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('#theme-switch')).toHaveAccessibleName('Switch to dark mode')
  }
  await page.locator('#theme-switch').click()
  await expect(page.locator('#sky .range i').first()).toHaveCSS('background-image', /ridge\.jpg/)
})

test('home goes straight to the frame grid; every discipline opens and returns', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#studio');
  await expect(page.getByRole('link', { name: 'Explore Launch films', exact: true })).toBeVisible();
  await expect(page.locator('#homepage .sequence')).toHaveCount(0);
  const home = await page.locator('#openingShot').boundingBox();
  expect(home?.height).toBe(2160);
  await expect(page.locator('.dynamic-frame')).toHaveCount(9);
  for (const [tile, heading] of [['Launch films', 'Launch films'], ['Web design', 'Web design'], ['Development', 'Development'], ['Art direction', 'Art direction'], ['Interaction', 'Interaction'], ['Studio', 'The studio']]) {
    await page.getByRole('link', { name: `Explore ${tile}`, exact: true }).click();
    await expect(page.locator('#detail-root')).toBeVisible();
    await expect(page.locator('#homepage')).toBeHidden();
    await expect(page.getByRole('heading', { name: heading, exact: true, level: 1 })).toBeVisible();
    await page.getByRole('link', { name: 'All disciplines', exact: true }).click();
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
  await page.getByRole('link', { name: 'Explore all disciplines', exact: true }).click();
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

test('frame hover reveals and resolves the coding-style Explore control', async ({ page }) => {
  await page.goto('/#studio');
  const frame = page.getByRole('link', { name: 'Explore Tools', exact: true });
  await frame.hover();
  await expect(frame.locator('.frame-explore')).toHaveCSS('opacity', '1');
  await expect(frame.locator('.explore-word')).toHaveText('EXPLORE');
  await expect(frame.locator('.explore-word')).toHaveAttribute('data-decoding', 'false');
  expect(await frame.locator('.frame-explore .ui-icon use').getAttribute('href')).toBe('icons.svg#diagonal');
  await page.locator('.dynamic-frames').screenshot({ path: '../AFTERFORM-grid-refined.png' });
  await frame.click();
  await expect(page.getByRole('heading', { name: 'Studio toolkit.', exact: true })).toBeVisible();
});

test('contact discipline opens a prepared enquiry and the sketch footer responds to motion controls', async ({ page }) => {
  await page.goto('/#contact');
  await expect(page.getByRole('heading', { name: 'What are you working on?', exact: true })).toBeVisible();
  await page.locator('.contact-projects [data-topic="Web design"]').click();
  await expect(page.getByRole('dialog', { name: 'Contact Afterform' })).toBeVisible();
  await expect(page.locator('.choices button[aria-pressed="true"]')).toHaveText('Web design');
  await expect(page.locator('#compose')).toHaveAttribute('href', /subject=Web%20design/);
  await page.keyboard.press('Escape');
  expect(await page.locator('#save').getAttribute('href')).toMatch(/^blob:/);

  await page.locator('#signature .paper').scrollIntoViewIfNeeded();
  await expect(page.locator('#signature')).toHaveClass(/entered/);
  await expect(page.locator('#signature .strike')).toHaveCount(9);
  await expect(page.locator('#signature .relic')).toHaveCount(3);
  await page.locator('#toggleInk').click();
  await expect(page.locator('#toggleInk')).toHaveText('Resume motion');
  await page.locator('#contact').screenshot({ path: '../AFTERFORM-contact-refined.png' });
});

test('phone contact and grid use stroke icons without emoji arrows', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#studio');
  await expect(page.locator('.dynamic-frame').first().locator('.frame-explore')).toHaveCSS('opacity', '1');
  expect(await page.locator('body').innerText()).not.toMatch(/[↗↖↙↘↑↓←→]/);
  await page.getByRole('link', { name: 'Explore Contact', exact: true }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('#contact').screenshot({ path: '../AFTERFORM-contact-mobile.png' });
  await page.evaluate(()=>scrollBy({top:-80,behavior:'instant'}));
  await expect(page.locator('#menu')).toBeInViewport();
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await expect(page.locator('#menu .ui-icon use')).toHaveAttribute('href', 'icons.svg#close');
});

test('hero entrance overlaps the navbar landing without shifting the page', async ({ page }) => {
  await page.addInitScript(() => {
    const watch = () => {
      const hero = document.querySelector('#home .identity')
      if (hero && document.querySelector('#welcome.docking') && Number(getComputedStyle(hero).opacity) > .05) {
        document.documentElement.dataset.landingWidth = String(document.documentElement.clientWidth)
      } else if (document.querySelector('#welcome') || document.readyState === 'loading') requestAnimationFrame(watch)
    }
    requestAnimationFrame(watch)
  })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-landing-width', /\d+/, { timeout: 10000 })
  await expect(page.locator('#welcome')).toHaveCount(0)
  await expect(page.locator('header .brand')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.clientWidth)).toBe(Number(await page.locator('html').getAttribute('data-landing-width')))
  await expect(page.locator('#home .identity')).toHaveCSS('opacity', '1')
})

for (const width of [320, 1440]) {
  test(`one opening shot fills the ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('#welcome')).toBeVisible();
    await expect(page.locator('#welcome .montage img.exposed')).toHaveCSS('object-fit', 'cover');
    const box = await page.locator('#welcome .montage').boundingBox();
    expect(box!.x).toBe(0);
    expect(box!.width).toBe(width);
    await expect(page.locator('#welcome .montage img:visible')).toHaveCount(1);
    expect(box!.y).toBe(0);
    expect(box!.height).toBe(900);
    await page.screenshot({ path: `../AFTERFORM-opening-${width}.png` });
    await page.keyboard.press('Enter');
    await expect(page.locator('body')).not.toHaveClass(/opening/);
  });
}

test('snow leaves three distinct metal strips and moves when touched', async ({ page }) => {
  await page.goto('/#openingShot')
  const strips = page.locator('#home .metal i')
  const snow = page.locator('#home .metal canvas.powder')
  await expect(snow).toBeVisible()
  await expect(strips).toHaveCount(3)
  const paths = await strips.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).clipPath))
  expect(new Set(paths).size).toBe(3)
  expect(paths[2]).toContain('98.67%')
  const box = await snow.boundingBox()
  await page.mouse.click(box!.x + box!.width * .84, box!.y + 16)
  await expect(strips.last()).toBeVisible()
  await page.hover('#reel')
  await expect(page.locator('#home .identity')).toBeVisible()
  await expect(page.locator('#home .identity')).toHaveCSS('opacity','1')
  await expect(page.locator('#teaser')).toHaveCSS('opacity', '1')
})

test('studio card flips and its surrounding backdrop returns home', async ({ page }) => {
  await page.goto('/card/')
  await page.locator('#card').click()
  await expect(page.locator('#card')).toHaveAttribute('aria-pressed','true')
  await page.mouse.click(8,260)
  await expect(page).toHaveURL(/\/#openingShot$/)
})

test('snow preference survives reload and both themes', async ({page}) => {
  await page.goto('/#openingShot')
  const toggle = page.locator('#snow-switch')
  await toggle.click()
  await expect(toggle).toHaveAccessibleName('Show snow')
  await page.reload()
  await expect(page.locator('#flurry')).toBeHidden()
  await page.locator('#theme-switch').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme','light')
  await expect(page.locator('html')).not.toHaveClass(/spilling/)
  await toggle.click()
  await expect(page.locator('#flurry')).toBeVisible()
  await expect(toggle).toHaveAccessibleName('Hide snow')
})

test('reel preview and player fill the viewport', async ({page}) => {
  await page.goto('/#openingShot')
  await page.hover('#reel')
  await expect(page.locator('#home')).toHaveClass(/watching/)
  const viewport = page.viewportSize()!
  await expect(page.locator('#teaser')).toHaveCSS('width', viewport.width+'px')
  await expect(page.locator('#teaser')).toHaveCSS('height', viewport.height+'px')
  // Press where the pointer is already hovering over the animated button.
  await page.mouse.down()
  await page.mouse.up()
  await expect(page.locator('#cinema')).toHaveCSS('width', viewport.width+'px')
  await expect(page.locator('#cinema')).toHaveCSS('height', viewport.height+'px')
  await expect(page.locator('#feature')).toHaveJSProperty('controls', false)
  await expect(page.locator('#feature')).toHaveJSProperty('muted', false)
  await expect(page.locator('#home .identity')).toHaveCSS('opacity','0')
  await page.keyboard.press('Escape')
  await expect(page.locator('#cinema')).not.toBeVisible()
  await expect(page.locator('#home .identity')).toHaveCSS('opacity','1')
})

for (const mode of ['dark','light']) {
  test('reel hover ends at button boundary in '+mode, async ({page})=>{
    await page.addInitScript(value=>localStorage.setItem('afterform-theme',value),mode)
    await page.goto('/#openingShot')
    const reel=page.locator('#reel'), preview=page.locator('#teaser')
    await reel.hover()
    await expect(page.locator('#home')).toHaveClass(/watching/)
    await expect(preview).toHaveJSProperty('muted',true)
    await expect(page.locator('#home .identity')).toHaveCSS('opacity','1')
    const {width,height}=page.viewportSize()!
    await page.mouse.move(width/2,height/2)
    await expect(preview).toHaveJSProperty('paused',true)
    await expect(preview).toHaveCSS('opacity','0')
    await page.mouse.click(width/2,height/2)
    await expect(page.locator('#cinema')).not.toBeVisible()
    await reel.hover()
    await expect(preview).toHaveJSProperty('paused',false)
    await page.mouse.down()
    await page.mouse.up()
    await page.mouse.move(width/2,height/2)
    await expect(page.locator('#feature')).toHaveJSProperty('paused',false)
    await expect(page.locator('#feature')).toHaveJSProperty('muted',false)
    await expect(preview).toHaveJSProperty('paused',true)
  })
}

for (const url of ['/#studio','/tools/','/#launch-films']) {
  test('Studio card returns to footer on '+url,async ({page})=>{
    await page.goto(url)
    const link=page.locator('#signature .fields a[href$="card/"]')
    await page.evaluate(()=>scrollTo({top:document.body.scrollHeight,behavior:'instant'}))
    await expect(link).toBeInViewport()
    const y=await link.evaluate(el=>el.getBoundingClientRect().top)
    await link.click()
    await expect(page.locator('#card')).toBeVisible()
    await page.mouse.click(15,300)
    await expect(page).toHaveURL(url)
    await expect(link).toBeInViewport()
    await expect.poll(()=>link.evaluate((el,top)=>Math.abs(el.getBoundingClientRect().top-top),y)).toBeLessThanOrEqual(2)
  })
}

test('light mode keeps Next film readable across film changes', async ({page})=>{
  await page.addInitScript(()=>localStorage.setItem('afterform-theme','light'))
  await page.goto('/#launch-films')
  await page.locator('.film-project').first().click()
  const next=page.locator('#next')
  for(const src of ['film1.mp4','film0.mp4','film2.mp4','film3.mp4','film4.mp4','film5.mp4']){
    await expect(page.locator('#popup video')).toHaveAttribute('src',src)
    await next.hover()
    await expect(next).toHaveCSS('color',await page.locator('#popup').evaluate(el=>getComputedStyle(el).color))
    await next.click()
  }
})

test('project viewers expose all work and keep the mobile heading clear', async ({page})=>{
  await page.setViewportSize({width:320,height:760})
  await page.emulateMedia({reducedMotion:'reduce'})
  for(const [route,count] of [['launch-films',6],['web-design',5]] as const){
    await page.goto('/#'+route)
    const list=page.locator('.lx-list button')
    await expect(list).toHaveCount(count)
    const back=await page.locator('.lx-top a').boundingBox()
    const title=await page.locator('.lx-top h1').boundingBox()
    expect(back!.x+back!.width).toBeLessThan(title!.x)
    for(let i=0;i<count;i++){
      await list.nth(i).click()
      await expect(page.locator('.lx h2')).toHaveAccessibleName(await list.nth(i).locator('span').textContent() || '')
      await expect.poll(()=>page.locator('.lx-layer.current img').evaluate((el: HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0)
      if(route==='web-design' && i<2)await expect(page.locator('.lx-go')).toHaveAttribute('href',['https://pulse-os-one.vercel.app/','https://bagley-ebon.vercel.app/'][i])
    }
    await page.getByRole('button',{name:'Next project'}).click()
    await expect(list.first()).toHaveAttribute('aria-pressed','true')
  }
})

test('scroll moves through the projects and releases the page at the end',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  for(const path of ['launch-films','web-design']){
    await page.goto('/#'+path)
    const buttons=page.locator('.lx-list button')
    await expect(buttons.first()).toHaveAttribute('aria-pressed','true')
    await page.mouse.move(540,400)
    await page.mouse.wheel(0,112)
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed','true')
    await page.mouse.wheel(0,-112)
    await expect(buttons.first()).toHaveAttribute('aria-pressed','true')
    await buttons.last().click()
    await page.mouse.wheel(0,160)
    await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(0)
  }
})
test('card actions stay available at phone and desktop widths',async({page})=>{
  for(const width of [320,1440]){
    await page.setViewportSize({width,height:800})
    await page.addInitScript(()=>Object.defineProperty(navigator,'share',{configurable:true,value:async ({url}:{url:string})=>{document.body.dataset.shared=url}}))
    await page.goto('/card/')
    await expect(page.locator('nav a').first()).toHaveAttribute('href','mailto:studiosafterform@gmail.com')
    await expect.poll(()=>page.locator('#rotor img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).naturalWidth===1400))).toBeTruthy()
    await page.locator('#card').click()
    await expect(page.locator('#card')).toHaveAttribute('aria-pressed','true')
    const download=page.waitForEvent('download')
    await page.locator('#save').click()
    expect((await download).suggestedFilename()).toBe('Afterform.vcf')
    await page.locator('#share').click()
    await expect(page.locator('body')).toHaveAttribute('data-shared',page.url())
  }
})

test('web design handles wheel over the header, margin and artwork',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/#web-design')
  const title=page.locator('.lx h2')
  await expect(title).toHaveAccessibleName('Pulse OS')
  for(const [x,y] of [[20,22],[1435,340],[1000,415]]){
    await page.mouse.move(x,y)
    await page.mouse.wheel(0,100)
    await expect(title).toHaveAccessibleName('Bagley')
    await page.mouse.wheel(0,-100)
    await expect(title).toHaveAccessibleName('Pulse OS')
  }
  await expect(page.locator('.lx-layer.current img')).toHaveAttribute('src','pulse-console.webp')
})

test('mountains give way to the tagline and the slim header follows scroll direction',async({page})=>{
  await page.goto('/#openingShot')
  const bar=page.locator('body > header')
  const scroll=async(fraction:number)=>page.evaluate(f=>scrollTo({top:innerHeight*f,behavior:'instant'}),fraction)
  await scroll(.9)
  await expect.poll(()=>bar.evaluate(el=>el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0)
  await expect(page.locator('#horizon p')).toHaveCSS('opacity','1')
  await scroll(.7)
  await expect(bar).toHaveCSS('padding-top','6px')
  await expect.poll(()=>bar.evaluate(el=>el.getBoundingClientRect().top)).toBe(0)
  await scroll(0)
  await expect(page.locator('#horizon')).toBeHidden()
})

test('final landscape becomes the three logo strips in one exposure',async({page})=>{
  await page.addInitScript(()=>{
    const plates:string[]=[]
    new MutationObserver(()=>{
      const img=document.querySelector<HTMLImageElement>('.montage .exposed')
      if(img && plates.at(-1)!==img.src)plates.push(img.src)
      const montage=document.querySelector<HTMLElement>('.montage')
      if(!montage || !img || !img.src.endsWith('/cut7.jpg'))return
      if(montage.getAnimations().some(a=>a.effect instanceof KeyframeEffect &&
        a.effect.getKeyframes().some(f=>String(f.clipPath).split('M').length===4))){
        document.documentElement.dataset.lastPlate=String(plates.filter(src=>src===img.src).length)
      }
    }).observe(document,{attributes:true,subtree:true,attributeFilter:['class','style']})
  })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-last-plate','1',{timeout:7000})
  await expect(page.locator('#welcome')).toHaveCount(0)
})
