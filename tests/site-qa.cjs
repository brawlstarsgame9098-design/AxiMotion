const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require(process.env.AXI_PLAYWRIGHT_PATH || 'playwright-core');
(async () => {
  const b = await chromium.launch({executablePath:process.env.AXI_CHROME || '/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
  try {
    await fs.mkdir('qa-output',{recursive:true});
    for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:320,height:760}]){
      const ctx=await b.newContext({viewport,hasTouch:viewport.width<721,permissions:['clipboard-read','clipboard-write'],acceptDownloads:true});
      const page=await ctx.newPage();const errors=[];page.on('pageerror',err=>errors.push(String(err)));
      await page.goto('http://127.0.0.1:8765/',{waitUntil:'networkidle'});
      await page.locator('#download').scrollIntoViewIfNeeded();
      for(const os of ['windows','android']){
        const code=page.locator('#'+os+'-hash');
        const details=code.locator('xpath=ancestor::details');
        await details.locator('summary').click();
        await code.scrollIntoViewIfNeeded();
        const layout=await code.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,docWidth:document.documentElement.clientWidth,docScroll:document.documentElement.scrollWidth}));
        assert(layout.scroll<=layout.width+1,JSON.stringify(layout));
        assert(layout.left>=-1 && layout.right<=layout.docWidth+1,JSON.stringify(layout));
        assert(layout.docScroll<=layout.docWidth+1,JSON.stringify(layout));
        const hash=await code.textContent();
        assert(/^[a-f0-9]{64}$/.test(hash));
        await page.locator('#copy-'+os).click();
        assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),hash);
        assert.match(await page.locator('#'+os+'-download').getAttribute('href'),/github\.com\/brawlstarsgame9098-design\/AxiMotion\/releases\/download\//);
      }
      await page.screenshot({path:'qa-output/downloads-'+viewport.width+'.png',fullPage:true});
      await page.locator('#feedback summary').click();
      await page.locator('#feedback-platform').selectOption('android');
      await page.locator('#note').fill('Test: preview');
      const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#save').click()]);
      const data=await fs.readFile(await download.path(),'utf8');
      assert(data.includes('AXI android 4.5')&&data.includes('Test: preview'),data);
      assert.match(await page.locator('#report-link').getAttribute('href'),/issues\/new\?template=bug-report\.yml/);
      assert.deepEqual(errors,[]);
      console.log('PASS',viewport.width,'px: SHA fits, clipboard, release links, bug report and local download');
      await ctx.close();
    }
  } finally {await b.close();}
})().catch(err=>{console.error(err);process.exit(1)});
