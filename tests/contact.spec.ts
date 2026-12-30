import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
  test('contact options and email copy at ' + width, async ({page,context}) => {
    await context.grantPermissions(['clipboard-read','clipboard-write']);
    await page.setViewportSize({width,height:830});
    await page.emulateMedia({reducedMotion:'reduce'});
    for(const path of ['/#contact','/tools/']){
      await page.goto(path);
      if(width===390) await page.locator('html').evaluate(el=>el.dataset.theme='light');
      const sheet=page.locator('dialog.studio-contact');
      const address='studiosafterform@gmail.com';
      for(const target of [page.locator('#signature .signoff a').first(),page.locator('#signature .fields a[href^="mailto"]'),...(path==='/#contact'?[page.locator('.contact-email')]:[])]){
        await target.click({timeout:6000});
        await expect(sheet).toBeVisible();
        await expect(sheet.locator('a').first()).toHaveAttribute('href','mailto:'+address);
        await expect(sheet.locator('a').last()).toHaveAttribute('href','https://ig.me/m/studiosafterform');
        await expect(sheet.evaluate(el=>el.scrollWidth<=el.clientWidth)).resolves.toBeTruthy();
        await sheet.getByText('Copy email').click();
        await expect(sheet.getByText('Copied')).toBeVisible();
        expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(address);
        await sheet.screenshot({path:'../../work/contact-sheet-'+width+'.png'});
        if(path==='/tools/') await page.mouse.click(5,5);
        else await page.keyboard.press('Escape');
        await expect(sheet).toBeHidden();
      }
    }
  });
}
