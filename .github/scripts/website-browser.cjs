'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const axe = require.resolve('axe-core/axe.min.js');

const origin = 'http://127.0.0.1:8765';
const root = process.cwd();
const candidates = ['index.html','about.html','projects.html','programs.html','team.html',
  'training.html','publications.html','sites.html','contact.html','profile-irwin-kabinje.html',
  'country-zambia.html','country-tanzania.html','country-united-states.html','privacy.html']
  .filter(p => fs.existsSync(path.join(root, p)));
const errors = new Set(), advisories = new Set();
const record = (set, name, kind) => set.add(name + ': ' + kind);
async function main() {
  const browser = await chromium.launch({headless:true});
  let checked = 0;
  try {
    for (const viewport of [{width:1365,height:900},{width:390,height:844}]) {
      const context = await browser.newContext({viewport, serviceWorkers:'block'});
      await context.route('**/*', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin === origin && ['GET','HEAD'].includes(request.method())) return route.continue();
        return route.abort();
      });
      for (const file of candidates) {
        const page = await context.newPage();
        let phase = file + ' / ' + viewport.width;
        page.on('pageerror', () => record(errors,phase,'uncaught JavaScript exception'));
        page.on('response', response => {
          if (response.url().startsWith(origin + '/') && response.status() >= 400)
            record(errors,phase,'same-origin HTTP error ' + response.status());
        });
        try {
          await page.goto(origin + '/' + file, {waitUntil:'load',timeout:30000});
          for (const lang of ['en','sw']) {
            phase = file + ' / ' + viewport.width + ' / ' + lang;
            const toggle = page.locator('button[data-lang="' + lang + '"]');
            if (await toggle.count() !== 1) { record(errors,phase,'missing language control'); continue; }
            await toggle.click();
            await page.waitForFunction(l => document.documentElement.lang === l,lang,{timeout:5000});
            if (await page.locator('main').count() !== 1) record(errors,phase,'missing or ambiguous main landmark');
            const width = await page.evaluate(() => ({
              viewport:document.documentElement.clientWidth, content:document.documentElement.scrollWidth
            }));
            if (width.content > width.viewport + 2) record(advisories,phase,'horizontal page overflow');
            // Inject axe without adding an external script or weakening page CSP.
            // The test runner evaluates the locally installed script, not a network resource.
            if (!(await page.evaluate(() => Boolean(window.axe)))) await page.evaluate(fs.readFileSync(axe,'utf8'));
            const result = await page.evaluate(async () => {
              const out = await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
              return out.violations.map(v => ({id:v.id,impact:v.impact,count:v.nodes.length}));
            });
            for (const v of result) record(advisories,phase,'axe '+v.id+' ('+v.impact+', '+v.count+' nodes)');
            // Inspect visible local images; ignore lazy images not yet requested.
            const broken = await page.locator('img').evaluateAll(nodes => nodes.some(n =>
              n.complete && n.naturalWidth === 0 && n.currentSrc.startsWith(location.origin+'/')));
            if (broken) record(errors,phase,'broken local image');
            checked++;
          }
        } catch (_) { record(errors,phase,'navigation, language or accessibility test did not complete'); }
        finally { await page.close(); }
      }
      await context.close();
    }
  } finally { await browser.close(); }
  console.log('Browser checks completed: '+checked+'; representative pages: '+candidates.length);
  for (const f of [...advisories].sort()) console.log('ADVISORY: '+f);
  for (const f of [...errors].sort()) console.error('ERROR: '+f);
  console.log(errors.size+' blocking browser findings; '+advisories.size+' advisory findings.');
  if (errors.size || !checked) process.exitCode=1;
}
main().catch(() => { console.error('Browser test infrastructure failed.'); process.exitCode=1; });
