'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const axe = require.resolve('axe-core/axe.min.js');

const origin = 'http://127.0.0.1:8765';
const root = process.cwd();
const candidates = fs.readdirSync(root).filter(p => p.endsWith('.html'))
  .concat(['zamdapp/amtrip/index.html'])
  .filter(p => fs.existsSync(path.join(root,p)) &&
    /data-page="/.test(fs.readFileSync(path.join(root,p),'utf8')));
const diagnostics = new Set();
const errors = new Set(), advisories = new Set();
const record = (set, name, kind) => set.add(name + ': ' + kind);
async function main() {
  const browser = await chromium.launch({headless:true});
  let checked = 0;
  try {
    for (const viewport of [{width:1365,height:900},{width:390,height:844},{width:320,height:800}]) {
      const context = await browser.newContext({viewport, serviceWorkers:'block'});
      await context.addInitScript(() => { window.__qaCspViolations = 0; document.addEventListener('securitypolicyviolation', () => window.__qaCspViolations++); });
      await context.route('**/*', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin === origin && ['GET','HEAD'].includes(request.method())) return route.continue();
        return route.abort();
      });
      for (const file of candidates) {
        const page = await context.newPage();
        let phase = file + ' / ' + viewport.width;
        page.on('request', request => {
          if (new URL(request.url()).origin !== origin || !['GET','HEAD'].includes(request.method()))
            record(errors,phase,'unexpected outbound request or method');
        });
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
            await toggle.focus();
            await page.keyboard.press('Enter');
            await page.waitForFunction(l => document.documentElement.lang === l,lang,{timeout:5000});
            const state = await page.evaluate(() => ({
              local: localStorage.length,
              session: Object.keys(sessionStorage).sort().join(','),
              value: sessionStorage.getItem('hacc-language'),
              focus: document.activeElement?.getAttribute('data-lang'),
              csp: window.__qaCspViolations,
              form: Boolean(document.querySelector('form[action]')),
              embed: Boolean(document.querySelector('iframe,object,embed'))
            }));
            if (await page.locator('main .eyebrow').count()) record(errors,phase,'redundant heading label');
            if (state.local || state.session !== 'hacc-language' || state.value !== lang)
              record(errors,phase,'unexpected browser storage');
            if (state.focus !== lang) record(errors,phase,'language control loses keyboard focus');
            if (state.csp || state.form || state.embed) record(errors,phase,'CSP violation or active submission/embed');
            if ((await context.cookies()).length) record(errors,phase,'unexpected site cookie');
            const copy = await page.locator('main').innerText();
            if(file==='research-disclaimer.html'&&(!copy.includes(lang==='en'?'Conceptual illustrations and artwork':'Taswira na sanaa za kidhana')||!copy.includes(lang==='en'?'Historical milestones':'Hatua muhimu za kihistoria')))
              record(errors,phase,'artwork disclosure missing from research disclaimer');
            if (/presented here as a public research summary|public project summary|public-facing research activities|muhtasari wa utafiti kwa umma/i.test(copy))
              record(errors,phase,'unnecessary public-summary narrative');
            if (await page.locator('main .project-card > p').count()) record(errors,phase,'repeated project summary on listing card');
            if (file.startsWith('project-')) {
              if (await page.locator('main .project-organization').count() !== 1 ||
                  !(await page.locator('main .project-org-people > li').count()))
                record(errors,phase,'missing or duplicate project organization chart');
              if (await page.locator('main .project-org-note').count()) record(errors,phase,'unnecessary project chart note');
              if (await page.locator('main .project-detail-main > p').count() !== 1)
                record(errors,phase,'missing or duplicate project overview');
            }
            if (file === 'projects.html') {
              const layout = page.locator('.project-directory-layout');
              const directory = await layout.evaluate(async n => {
                const art = n.querySelector('.project-directory-art img');
                if (art) {art.loading='eager'; try { await art.decode(); } catch {}}
                const rows = [...n.querySelectorAll('.project-directory-row')];
                const links = rows.map(row=>row.querySelector('.project-directory-link'));
                return {rows:rows.length,groups:n.querySelectorAll('.project-group').length,
                  image:!!art?.naturalWidth && art.getAttribute('alt')==='',
                  overflow:rows.some(r=>r.scrollWidth>r.clientWidth+2),
                  links:links.every((a,i)=>!!a && a.getAttribute('href')==='project-'+rows[i].id+'.html' &&
                    a.getAttribute('aria-label') && a.getBoundingClientRect().height>=44)};
              });
              if(directory.rows!==10 || directory.groups!==5 || !directory.image ||
                  directory.overflow || !directory.links) record(errors,phase,'project directory layout regression');
              const search = page.locator('#project-search');
              await search.fill('metabolomics');
              if (!await page.locator('#keaap-kshv-immune').isVisible())
                record(errors,phase,'project search no longer matches scientific description');
              await search.fill('zzzxxyynotaproject');
              if(await layout.isVisible() || !await page.locator('#project-empty').isVisible())
                record(errors,phase,'empty project directory filter state regression');
              await search.fill('');
              if(!await layout.isVisible() || await page.locator('.project-directory-row:visible').count()!==10)
                record(errors,phase,'cleared project search does not restore all records');
            }
            if (file === 'pilot-projects.html' || file === 'amtrip-pilot-projects.html') {
              const scope = page.locator('#pilot-filter select[name="scope"]');
              const values = await scope.locator('option').evaluateAll(nodes=>nodes.map(x=>x.value));
              if (values.join(',') !== ',zambia,tanzania,joint') record(errors,phase,'pilot geography options missing');
              const records = page.locator('.pilot-record');
              const total = await records.count();
              for (const value of ['zambia','tanzania','joint','']) {
                await scope.selectOption(value);
                const visible = await page.locator('.pilot-record:visible').count();
                const expected = value ? await page.locator('.pilot-record[data-scope="'+value+'"]').count() : total;
                if (visible!==expected) record(errors,phase,'pilot geography filter mismatch');
                if ((await page.locator('#pilot-empty').isVisible()) !== (expected===0)) record(errors,phase,'pilot empty-state mismatch');
              }
              if (total) {
                const recordCard=records.first(), href=await recordCard.locator('.pilot-record-link').getAttribute('href');
                if (!/^pilot-study-[a-z0-9-]+\.html$/.test(href)) record(errors,phase,'pilot study detail link missing');
                const parent = page.locator('#pilot-filter select[name="parent"]');
                const parentId=await recordCard.getAttribute('data-parent');
                await parent.selectOption(parentId);
                if (!(await recordCard.isVisible())) record(errors,phase,'pilot parent filter mismatch');
                await parent.selectOption('');
              }
              const search=page.locator('#pilot-filter input[name="query"]');
              await search.fill('zzzxxyynotapilotproject');
              if (await page.locator('.pilot-record:visible').count() || !(await page.locator('#pilot-empty').isVisible())) record(errors,phase,'pilot search empty state mismatch');
              await search.fill('');
              if (await page.locator('.pilot-record:visible').count()!==total) record(errors,phase,'pilot search clear mismatch');
            }
            if (file === 'pilot-study-che.html') {
              if (await page.locator('main .pilot-person-card').count()!==3 ||
                  await page.locator('main .pilot-person-role').allTextContents().then(roles=>roles.some(r=>r!=='Co-Principal Investigator')) ||
                  await page.locator('main a[href="zamdapp/amtrip/index.html"]').count()<1 ||
                  await page.locator('main img[src="assets/img/jane-musumali.webp"]').count()!==1 ||
                  await page.locator('main .pilot-output').count()!==0)
                record(errors,phase,'CHE programme, investigators, portrait, or outputs incorrect');
            }
            if (file === 'zamdapp/amtrip/index.html' &&
                (await page.locator('main .amtrip-meeting-feature, main img[src="assets/img/amtrip-fellowship-meeting.webp"], main #amtrip-meeting-heading').count()!==0 ||
                await page.locator('main #amtrip-pilots-heading').count()!==1))
              record(errors,phase,'Duplicate AMTRIP fellowship photo or missing pilot projects');
            if (file === 'zamdapp/amtrip/index.html') {
              const presentation=page.locator('main .amtrip-presentations');
              if (await presentation.count()!==1 || await presentation.locator('h2').count()!==1 ||
                  await presentation.locator('img[src="assets/img/amtrip-student-pilot-presentations.webp"]').count()!==1 ||
                  await presentation.locator('figcaption,p').count()!==0)
                record(errors,phase,'AMTRIP presentation photograph missing or unwanted description');
            }
            if (file === 'training.html') {
              const feature=page.locator('.training-feature');
              if (await feature.count()!==1 || await feature.locator('h1').count()!==1 ||
                  await feature.locator('img[src="assets/img/amtrip-fellowship-meeting.webp"]').count()!==1 ||
                  await feature.locator('.training-pathway').count()!==3)
                record(errors,phase,'Training feature or pathways missing');
              const type=await feature.evaluate(n=>{
                const style=selector=>getComputedStyle(n.querySelector(selector));
                const title=style('h1'),lead=style('.training-feature-lead'),pathway=style('.training-pathway-title'),desc=style('.training-pathway-description'),link=style('.training-feature-programmes a');
                const size=v=>parseFloat(v.fontSize);
                const root=parseFloat(getComputedStyle(document.documentElement).fontSize);
                return {title:size(title)/root,lead:size(lead)/root,pathway:size(pathway)/root,desc:size(desc)/root,link:size(link)/root,
                  family:title.fontFamily===pathway.fontFamily&&lead.fontFamily===desc.fontFamily&&lead.fontFamily===link.fontFamily,
                  pathSizes:[...n.querySelectorAll('.training-pathway-title')].map(x=>getComputedStyle(x).fontSize),
                  overflow:[...n.querySelectorAll('.training-feature-copy,.training-pathway')].some(x=>x.scrollWidth>x.clientWidth+2)};
              });
              if (!type.family || type.title<1.99 || type.title>2.76 || type.lead!==1 || type.desc!==1 ||
                  type.pathway<1.12 || type.pathway>1.38 || type.link<.93 || type.link>.95 ||
                  new Set(type.pathSizes).size!==1 || type.overflow)
                record(errors,phase,'Training typography scale or pathway layout regression');
              for (const href of ['#fellows-directory','#training-areas','publications.html']) {
                if (await feature.locator('.training-pathway[href="'+href+'"]').count()!==1)
                  record(errors,phase,'Training pathway destination missing');
              }
              if (await page.locator('#training-areas').count()!==1 || await page.locator('#fellows-directory').count()!==1)
                record(errors,phase,'Training anchor target missing');

              await page.locator('#fellows-filter select[data-filter="program"]').selectOption('AMTRIP');
              await page.locator('#fellows-filter select[data-filter="status"]').selectOption('Alumni');
              for (const profile of ['profile-jane-musumali-musonda.html','profile-watson-zulu.html']) {
                const matched=page.locator('.fellow-record:visible').filter({has:page.locator('a[href="'+profile+'"]')});
                if (await matched.count()!==1) record(errors,phase,'confirmed AMTRIP alumni missing from status filter');
              }
              await page.locator('#fellows-filter select[data-filter="status"]').selectOption('Current fellow');
              const bwanga=page.locator('.fellow-record:visible').filter({has:page.locator('a[href="profile-alick-bwanga.html"]')});
              if (await bwanga.count()!==1 || !(await bwanga.innerText()).includes('Alick Bwanga, MBChB, MMed'))
                record(errors,phase,'Dr. Bwanga missing from current AMTRIP fellows');
              await page.locator('#fellows-filter select[data-filter="status"]').selectOption('');
              await page.locator('#fellows-filter select[data-filter="program"]').selectOption('');
            }
            if (file === 'publications.html') {
              const publications=page.locator('#publication-results .publication-card:visible');
              if (await publications.count()!==37)
                record(errors,phase,'Updated publication database count incorrect');
              const search=page.locator('#publication-search');
              await search.fill('10.1158/1538-7755.disp25-c013');
              if (await publications.count()!==1 || !(await publications.first().innerText()).includes('Published conference abstract'))
                record(errors,phase,'Published conference abstract missing or not labelled');
              await search.fill('');
              if (await publications.count()!==37) record(errors,phase,'Publication search clear mismatch');
              if (await page.locator('#publication-results a[href="https://doi.org/10.1128/jvi.01043-26"]').count()!==1) record(errors,phase,'New publication DOI missing or duplicated');
              if (await page.locator('#publication-results a[href="https://doi.org/10.3332/ecancer.2026.2232"]').count()!==1) record(errors,phase,'New publication DOI missing or duplicated');
              if (await page.locator('#publication-results a[href="https://doi.org/10.3390/cancers18172811"]').count()!==1) record(errors,phase,'New publication DOI missing or duplicated');
              if (await page.locator('#publication-results a[href="https://doi.org/10.1186/s13256-026-06190-w"]').count()!==1) record(errors,phase,'New publication DOI missing or duplicated');
              if (await page.locator('#publication-results a[href="https://doi.org/10.1371/journal.pgph.0006741"]').count()!==1) record(errors,phase,'New publication DOI missing or duplicated');
            }
            if (file === 'team.html') {
              const filter=page.locator('#team-filter');
              const cards=page.locator('.team-results .team-profile');
              const danielle=cards.filter({has:page.locator('a[href="profile-danielle-shea.html"]')});
              const initial=await cards.count();
              if ((await page.locator('.team-directory h2').innerText())!==(lang==='en'?'Research Team Directory':'Orodha ya timu ya utafiti') ||
                  await danielle.count()!==1 || initial<29)
                record(errors,phase,'inclusive research team directory or Danielle profile missing');
              await filter.locator('select[name="country"]').selectOption('United States');
              await filter.locator('select[name="group"]').selectOption('Laboratory and Research Operations');
              await filter.locator('input[name="query"]').fill('Danielle Shea');
              if (!await danielle.isVisible() || await page.locator('.team-results .team-profile:visible').count()!==1)
                record(errors,phase,'Danielle country/group/name filters do not match');
              const loaded=await danielle.locator('img').evaluate(async image=>{image.loading='eager';try{await image.decode();return image.naturalWidth>0;}catch{return false;}});
              if (!loaded) record(errors,phase,'Danielle portrait failed to load');
              await filter.locator('input[name="query"]').fill('nonexistentprofilezzx');
              if (await danielle.isVisible() || !await page.locator('#team-empty').isVisible())
                record(errors,phase,'team no-results state regression');
              await filter.locator('button[type="reset"]').click();
              await page.waitForFunction(n=>[...document.querySelectorAll('.team-results .team-profile')].filter(c=>!c.hidden).length===n,initial);
            }
            // Check each published profile against its own name and exact verified article list.
            const publicationProfiles = {
              'profile-angela-mlole.html': ['Angela Mlole', ['10.1186/s13256-026-06190-w']],
              'profile-chacha-mwita.html': ['Chacha Mwita', ['10.3332/ecancer.2026.2232','10.1186/s13256-026-06190-w','10.1371/journal.pgph.0006741']],
              'profile-charles-wood.html': ['Charles Wood, PhD', ['10.1128/jvi.01043-26','10.3332/ecancer.2026.2232','10.3390/cancers18172811','10.1186/s13256-026-06190-w','10.1371/journal.pgph.0006741']],
              'profile-john-ngowi.html': ['John Ngowi', ['10.3332/ecancer.2026.2232','10.1371/journal.pgph.0006741']],
              'profile-john-west.html': ['John West, PhD', ['10.1128/jvi.01043-26','10.3390/cancers18172811']],
              'profile-julius-mwaiselage.html': ['Julius Mwaiselage', ['10.3332/ecancer.2026.2232','10.3390/cancers18172811','10.1186/s13256-026-06190-w','10.1371/journal.pgph.0006741']],
              'profile-owen-ngalamika.html': ['Owen Ngalamika, MBBS, MMed', ['10.1128/jvi.01043-26','10.1186/s13256-026-06190-w','10.1371/journal.pgph.0006741']],
              'profile-salum-lidenge.html': ['Salum Lidenge', ['10.1128/jvi.01043-26','10.3332/ecancer.2026.2232','10.1186/s13256-026-06190-w','10.1371/journal.pgph.0006741']]
            };
            if (publicationProfiles[file]) {
              const [name, dois] = publicationProfiles[file];
              const profile = page.locator('main');
              if ((await page.locator('body').getAttribute('data-person')) !== file.slice(8,-5) ||
                  (await profile.locator('h1').innerText()).trim() !== name ||
                  (await profile.locator('.team-profile-info h3').innerText()).trim() !== name)
                record(errors,phase,'Publication profile identity mismatch');
              const verifiedDois = [...new Set(Object.values(publicationProfiles).flatMap(v=>v[1]))];
              for (const doi of verifiedDois) {
                const count = await profile.locator('.team-citations a[href="https://doi.org/'+doi+'"]').count();
                if (count !== (dois.includes(doi)?1:0)) record(errors,phase,'Publication authorship mapping mismatch: '+doi);
              }
            }
            if (file === 'profile-chacha-mwita.html' &&
                (await page.locator('main .team-role').innerText()).trim() !== 'Co-Director')
              record(errors,phase,'Chacha Mwita Co-Director role incorrect');
            if (file === 'index.html') {
              const latest = page.locator('.cs-publication-grid .cs-publication');
              if (await latest.count() !== 2 ||
                  await latest.first().locator('a[href="https://doi.org/10.1128/jvi.01043-26"]').count() !== 1)
                record(errors,phase,'Latest homepage publication missing or incorrectly ordered');
            }
            if (file === 'profile-stepfanie-siyumbwa.html') {
              const profileCopy = await page.locator('main .team-extended-body').innerText();
              if (!profileCopy.includes('Artificial intelligence in health (emerging research direction)') ||
                  !profileCopy.includes('Research reproducibility and transparent analytical workflows') ||
                  /survival analysis/i.test(profileCopy))
                record(errors,phase,'Stepfanie research interests incorrectly rendered');
            }
            if (file === 'profile-for-yue-tso.html' && (await page.locator('main h1').innerText()).trim() !== 'For Yue Tso, PhD')
              record(errors,phase,'Unrelated For Yue Tso profile identity changed');
            if (file === 'profile-aaron-mujajati.html') {
              const profile = page.locator('main');
              if ((await page.locator('body').getAttribute('data-person')) !== 'aaron-mujajati' ||
                  (await profile.locator('h1').innerText()).trim() !== 'Aaron Mujajati' ||
                  (await profile.locator('.team-profile-info h3').innerText()).trim() !== 'Aaron Mujajati' ||
                  (await profile.locator('.team-role').innerText()).trim() !== 'Advisory Board Member')
                record(errors,phase,'Restored Advisory Board profile identity or role mismatch');
              const portrait=profile.locator('img[src="assets/img/aaron-mujajati-board.webp"]');
              if (await portrait.count()!==1 || !(await portrait.evaluate(async img=>{img.loading='eager';try{await img.decode();}catch{}return img.complete&&img.naturalWidth===880&&img.naturalHeight===1100;})))
                record(errors,phase,'Approved Mujajati portrait missing or incorrect');
            }
            if (['team.html','organization.html','country-zambia.html'].includes(file) &&
                await page.locator('main a[href="profile-aaron-mujajati.html"]').count()===0)
              record(errors,phase,'Reinstated Advisory Board member missing');
            if (file === 'profile-danielle-shea.html') {
              const profile=page.locator('main');
              const text=await profile.innerText();
              if (!text.includes('Danielle Shea') || !text.includes('Laboratory Manager') || !text.includes('LSU Health New Orleans') ||
                  await profile.locator('img[src="assets/img/danielle-shea-portrait.webp"]').count()!==1 ||
                  await profile.locator('a[href^="https://orcid.org/"]').count()!==0)
                record(errors,phase,'Danielle profile incorrectly rendered');
            }
            if (file === 'country-united-states.html') {
              const chart=page.locator('#us-research-team');
              const manager=chart.locator('.us-team-manager');
              if (await chart.locator('.us-team-card').count()!==9 ||
                  await chart.locator('.us-team-branches .us-team-card').count()!==2 ||
                  await manager.locator('a[href="profile-danielle-shea.html"]').count()!==1 ||
                  await manager.locator('img[src="assets/img/danielle-shea-portrait.webp"]').count()!==1 ||
                  await chart.locator('a[href="profile-charles-wood.html"]').count()!==1 ||
                  await chart.locator('a[href="profile-john-west.html"]').count()!==1)
                record(errors,phase,'U.S. laboratory team roles or profile links missing');
            }
            if (['team.html','organization.html','profile-danielle-shea.html'].includes(file) &&
                await page.locator('main a[href="country-united-states.html#us-research-team"]').count()===0)
              record(errors,phase,'U.S. laboratory team navigation missing');
            if (file === 'country-united-states.html' &&
                await page.locator('main #people a[href="profile-danielle-shea.html"]').count()!==1)
              record(errors,phase,'Danielle missing from United States portfolio');
            if (file === 'profile-charles-wood.html') {
              const portrait=page.locator('main img[src="assets/img/charles-wood-portrait.webp"]');
              if (await portrait.count()!==1 || !(await portrait.evaluate(async img=>{img.loading='eager';try{await img.decode();}catch{}return img.complete&&img.naturalWidth>0;})))
                record(errors,phase,'Charles Wood portrait missing or not loaded');
              for (const selector of ['.page-hero h1','.team-profile-info h3','.team-extended-body h4','.team-extended-body p:not(.team-qualifications)']) {
                const font=await page.locator('main '+selector).first().evaluate(e=>getComputedStyle(e).fontFamily);
                if (!font.includes('IBM Plex Sans')) record(errors,phase,'Researcher profile typography inconsistent: '+selector);
              }
            }
            if (file === 'profile-alick-bwanga.html') {
              const profile=page.locator('main');
              if (await profile.locator('a[href="https://orcid.org/0000-0002-4831-1022"]').count()!==1 ||
                  await profile.locator('img[src="assets/img/alick-bwanga-portrait.webp"]').count()!==1 ||
                  await profile.locator('.team-citations li').count()!==5 ||
                  !((await profile.innerText()).includes('Consultant General Surgeon')) ||
                  !((await profile.innerText()).includes('Current Fellow')))
                record(errors,phase,'Dr. Bwanga profile or verified publications missing');
            }
            if (file === 'profile-watson-zulu.html') {
              if (await page.locator('main a[href="https://orcid.org/0000-0002-1907-6625"]').count()!==1 ||
                  await page.locator('main img[src="assets/img/watson-zulu-portrait.webp"]').count()!==1 ||
                  await page.locator('main a[href="pilot-study-che.html"]').count()!==1)
                record(errors,phase,'Watson profile information or CHE linkage missing');
            }
            if (file === 'profile-stepfanie-siyumbwa.html') {
              const profileText=await page.locator('main').innerText();
              if (!profileText.includes('Master of Public Health (concentration in Biostatistics)') || profileText.includes('MPH (Biostatistics)'))
                record(errors,phase,'Stepfanie qualification wording incorrect');
            }
            if (file === 'profile-jane-musumali-musonda.html') {
              if (await page.locator('main a[href="https://orcid.org/0000-0002-2248-0776"]').count()!==1 ||
                  await page.locator('main img[src="assets/img/jane-musumali.webp"]').count()!==1 ||
                  await page.locator('main a[href="pilot-study-che.html"]').count()!==1)
                record(errors,phase,'Jane profile or CHE linkage missing');
            }
            if (file === 'pilot-study-seroreversion.html') {
              const arms=page.locator('main .pilot-arm');
              if (await arms.count()!==2 || await page.locator('#pilot-arm-zambia .pilot-person-card').count()!==3)
                record(errors,phase,'Seroreversion country teams missing');
              if (await page.locator('main a[href="project-keaap-kshv-reservoirs.html"]').count()<1 ||
                  await page.locator('main a[href="profile-michael-paraskevas.html"]').count()<1 ||
                  await page.locator('main img[src="assets/img/michael-paraskevas.webp"]').count()!==1)
                record(errors,phase,'Seroreversion hierarchy or portrait missing');
              if (await page.locator('.pilot-study-outputs .pilot-output').count()!==0 ||
                  await page.locator('.pilot-planned').count()!==0)
                record(errors,phase,'unapproved research outputs visible');
            }
            if (file === 'profile-michael-paraskevas.html' || file === 'profile-dr-cordelia-maria-himwaze.html') {
              const michael=file === 'profile-michael-paraskevas.html';
              const id=michael?'0009-0009-4548-8074':'0000-0003-3989-0314';
              if (await page.locator('main a[href="https://orcid.org/'+id+'"]').count()!==1)
                record(errors,phase,'ORCID profile link missing');
              if (michael && await page.locator('main img[src="assets/img/michael-paraskevas.webp"]').count()!==1)
                record(errors,phase,'Michael portrait missing');
            }
            if (file === 'index.html') {
              const cta = page.locator('.cs-hero .cs-primary');
              const ctaInfo = await cta.evaluate(n => ({
                target:n.getAttribute('href'),w:n.getBoundingClientRect().width,
                h:n.getBoundingClientRect().height, overflow:n.scrollWidth>n.clientWidth+2,
                gradient:getComputedStyle(n).backgroundImage.includes('linear-gradient'),
                arrow:!!n.querySelector('span[aria-hidden="true"]')
              }));
              if (ctaInfo.target!=='research.html' || ctaInfo.w<44 || ctaInfo.h<44 ||
                  ctaInfo.overflow || !ctaInfo.gradient || !ctaInfo.arrow)
                record(errors,phase,'hero CTA structure, size or link regression');
              await page.emulateMedia({reducedMotion:'no-preference'});
              await cta.hover();
              await page.waitForFunction(() => getComputedStyle(document.querySelector('.cs-hero .cs-primary > span')).transform!=='none',null,{timeout:2000});
              if (viewport.width >= 1100) {
                const transparent = await page.locator('.cs-ribbon-people,.cs-ribbon-contact').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).backgroundColor==='rgba(0, 0, 0, 0)'));
                if (!transparent) record(errors,phase,'Upper ribbon callouts are not transparent');
              }
              await page.emulateMedia({reducedMotion:'reduce'});
              if(await cta.locator('span[aria-hidden="true"]').evaluate(n=>getComputedStyle(n).transform)!=='none')
                record(errors,phase,'hero CTA ignores reduced-motion preference');
              await page.emulateMedia({reducedMotion:'no-preference'});
              await cta.focus();
              if(!await cta.evaluate(n=>getComputedStyle(n).outlineStyle!=='none' && parseFloat(getComputedStyle(n).outlineWidth)>=2))
                record(errors,phase,'hero CTA keyboard focus indicator missing');
              const editorial = await page.evaluate(async () => {
                const cards=[...document.querySelectorAll('.cs-publication-grid .cs-publication')];
                const metrics=[...document.querySelectorAll('.cs-metric-grid .cs-metric')];
                const portfolio=[...document.querySelectorAll('.cs-portfolio-metrics .cs-metric')];
                const years=[...document.querySelectorAll('.cs-year-bar')];
                const countryMeters=[...document.querySelectorAll('.cs-country-stat meter')];
                const fellowStatuses=[...document.querySelectorAll('.cs-fellow-status strong')];
                const programmeValues=[...document.querySelectorAll('.cs-programme-status strong')];
                const arts=[...document.querySelectorAll('.cs-publication-art img')];
                await Promise.all(arts.map(im=>im.decode().catch(()=>null)));
                const expectedYears=SITE_DATA.publications.reduce((all,p)=>(all[p.year]=(all[p.year]||0)+1,all),{});
                const totalProfiles=Object.keys(INVESTIGATOR_PROFILES).length;
                const fellowRecords=SITE_DATA.fellowDirectory.filter(f=>f.approved===true&&f.name&&["AMTRIP","TRMTRIP/TAMTRP"].includes(f.program));
                const values=metrics.map(n=>Number(n.querySelector('strong').textContent));
                const programValues=portfolio.map(n=>Number(n.querySelector('strong').textContent));
                return {cards:cards.length,metrics:metrics.length,portfolio:portfolio.length,
                  feature:arts.length===2&&arts.every(im=>im.naturalWidth===1000&&im.naturalHeight===563)&&arts[0].getAttribute('src').endsWith('publication-ebv-humoral.webp')&&arts[1].getAttribute('src').endsWith('publication-kshv-reservoirs.webp'),
                  dates:cards.map(n=>n.querySelector('time')?.getAttribute('datetime')),
                  totals:JSON.stringify(values)===JSON.stringify([SITE_DATA.publications.length,totalProfiles,fellowRecords.length,SITE_DATA.sites.length]),
                  capacity:JSON.stringify(programValues)===JSON.stringify([SITE_DATA.programs.length,5,SITE_DATA.pilotProjects.filter(p=>p.approved===true).length,SITE_DATA.labFacilities.length,SITE_DATA.teamGovernance.advisoryBoard.length,SITE_DATA.trainingAreas.length]),
                  yearMatch:years.every(n=>Number(n.dataset.count)===(expectedYears[n.dataset.year]||0))&&years.reduce((sum,n)=>sum+Number(n.dataset.count),0)===SITE_DATA.publications.length,
                  peopleMatch:countryMeters.reduce((sum,n)=>sum+Number(n.value),0)===totalProfiles,
                  fellowsMatch:fellowStatuses.reduce((sum,n)=>sum+Number(n.textContent),0)===fellowRecords.length,
                  programmeMatch:programmeValues.reduce((sum,n)=>sum+Number(n.textContent),0)===SITE_DATA.publications.length,
                  overflow:[...cards,...metrics,...portfolio,...document.querySelectorAll('.cs-stat-panel,.cs-year-bars')].some(n=>n.scrollWidth>n.clientWidth+2)};
              });
              if(editorial.cards!==2 || editorial.metrics!==4 || editorial.portfolio!==6 || !editorial.feature ||
                  JSON.stringify(editorial.dates)!==JSON.stringify(['2026-11-17','2026-11-16']) ||
                  !editorial.totals || !editorial.capacity || !editorial.yearMatch || !editorial.peopleMatch || !editorial.fellowsMatch || !editorial.programmeMatch || editorial.overflow)
                record(errors,phase,'homepage editorial publications or data dashboard regression: '+JSON.stringify(editorial));
              const cleanArt = await page.evaluate(() => {
                const publications=document.querySelector('.cs-editorial-list'),legacy=document.querySelector('.cs-research-legacy');
                return {labels:document.querySelectorAll('.cs-publication-art figcaption,.cs-legacy-art figcaption,.cs-history-note').length,
                  ordered:!!(publications?.compareDocumentPosition(legacy)&Node.DOCUMENT_POSITION_FOLLOWING)};
              });
              if(cleanArt.labels!==0||!cleanArt.ordered) record(errors,phase,'homepage artwork labels or section order regression: '+JSON.stringify(cleanArt));
              const heritage = await page.evaluate(async () => {
                const art=document.querySelector('.cs-legacy-art img');
                if(art) await art.decode().catch(()=>null);
                const events=[...document.querySelectorAll('.cs-history-event')];
                const dates=events.map(e=>Number(e.querySelector('time').dateTime));
                return {dates,expected:[...SITE_DATA.researchLegacy.milestones].sort((a,b)=>a.year-b.year).map(m=>m.year),
                  sourced:events.every(e=>e.querySelector('.cs-history-detail a[href^="https://"]')),
                  art:art?.naturalWidth===1200&&art?.naturalHeight===800,
                  visible:document.querySelector('.cs-legacy-figure strong')?.textContent==='30+',
                  anchor:document.querySelector('.cs-legacy-link')?.getAttribute('href')==='#research-history',
                  overflow:[...document.querySelectorAll('.cs-legacy-figure,.cs-legacy-copy,.cs-history-event')].some(n=>n.scrollWidth>n.clientWidth+2)};
              });
              if(JSON.stringify(heritage.dates)!==JSON.stringify(heritage.expected)||!heritage.sourced||!heritage.art||!heritage.visible||!heritage.anchor||heritage.overflow)
                record(errors,phase,'homepage research history regression: '+JSON.stringify(heritage));
              const firstMilestone=page.locator('.cs-history-event').first();
              await firstMilestone.locator('summary').focus();
              await page.keyboard.press('Enter');
              if(await firstMilestone.evaluate(e=>e.open)) record(errors,phase,'history milestone does not close by keyboard');
              await page.keyboard.press('Enter');
              if(!await firstMilestone.evaluate(e=>e.open)) record(errors,phase,'history milestone does not open by keyboard');
              const themes = await page.evaluate(() => {
                const groups=[...document.querySelectorAll('.cs-themes .home-theme-domain')];
                return {groups:groups.length,topics:groups.map(g=>g.querySelectorAll('li').length),
                  titleColors:groups.map(g=>getComputedStyle(g.querySelector('h3')).color),
                  overflow:groups.some(g=>g.scrollWidth>g.clientWidth+2)};
              });
              if(themes.groups!==3 || JSON.stringify(themes.topics)!==JSON.stringify([3,3,3]) ||
                  themes.overflow || themes.titleColors.some(c=>c!=='rgb(0, 39, 178)'))
                record(errors,phase,'minimal research theme directory regression');
              const ribbon = await page.evaluate(async () => {
                const art=document.querySelector('.cs-ribbon-art');
                const links=[...document.querySelectorAll('.cs-community-ribbon .cs-ribbon-link')];
                if(art) { art.loading='eager'; try {await art.decode();} catch {} }
                return {targets:links.map(a=>a.getAttribute('href')),
                  minHeight:Math.min(...links.map(a=>a.getBoundingClientRect().height)),
                  overflow:links.some(a=>a.scrollWidth>a.clientWidth+2),
                  image:!!art?.naturalWidth && art.getAttribute('alt')==='' && art.getAttribute('aria-hidden')==='true'};
              });
              if(JSON.stringify(ribbon.targets)!==JSON.stringify(['team.html','training.html','contact.html']) ||
                  ribbon.minHeight<44 || ribbon.overflow || !ribbon.image)
                record(errors,phase,'community ribbon links or image regression');
              await page.emulateMedia({reducedMotion:'reduce'});
              if(await page.locator('.cs-ribbon-art').evaluate(n=>getComputedStyle(n).animationName)!=='none')
                record(errors,phase,'community ribbon ignores reduced-motion preference');
              await page.emulateMedia({reducedMotion:'no-preference'});
              // All three countries stay compact and keyboard/touch accessible.
              await page.evaluate(() => document.fonts.ready);
              const countryNav = await page.locator('#research-network .cs-node').evaluateAll(nodes => ({
                targets: nodes.length,
                headingFont: getComputedStyle(document.querySelector('#main h1')).fontFamily,
                fonts: nodes.map(n=>getComputedStyle(n.querySelector('.cs-node-name')).fontFamily),
                weights: nodes.map(n=>getComputedStyle(n.querySelector('.cs-node-name')).fontWeight),
                minHeight: Math.min(...nodes.map(n => n.getBoundingClientRect().height)),
                minWidth: Math.min(...nodes.map(n => n.getBoundingClientRect().width)),
                overflow: nodes.some(n => n.scrollWidth > n.clientWidth + 2),
                navHeight: nodes[0]?.parentElement.getBoundingClientRect().height
              }));
              if (countryNav.targets !== 3 || countryNav.minHeight < 44 ||
                  countryNav.minWidth < 44 || countryNav.overflow || countryNav.navHeight > 76)
                record(errors,phase,'country navigation is not compact or accessible');
              if (!countryNav.headingFont.includes('Bodoni Moda') || countryNav.fonts.some(f=>f!==countryNav.headingFont) || countryNav.weights.some(w=>w!=='400'))
                record(errors,phase,'country navigation typography differs from editorial headings');
              // Exercise the interactive network and main navigation by keyboard only.
              const site = page.locator('[data-country-node="Tanzania"]');
              await site.focus();
              await page.keyboard.press('Enter');
              if (await site.getAttribute('aria-current') !== 'true' ||
                  !await page.locator('[data-country-panel="Tanzania"]').isVisible())
                record(errors,phase,'network selection not keyboard operable');
              const skip = page.locator('.skip-link');
              await skip.focus();
              await page.keyboard.press('Enter');
              if (await page.evaluate(()=>document.activeElement?.id) !== 'main')
                record(errors,phase,'skip link does not move keyboard focus');
              const mobile = page.locator('.nav-toggle');
              if (await mobile.isVisible()) {
                await mobile.focus();
                await page.keyboard.press('Enter');
                if (await mobile.getAttribute('aria-expanded') !== 'true') record(errors,phase,'mobile menu not keyboard operable');
                await page.keyboard.press('Escape');
                if (await mobile.getAttribute('aria-expanded') !== 'false') record(errors,phase,'mobile menu does not close with Escape');
              }
            }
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
              return out.violations.map(v => ({id:v.id,impact:v.impact,count:v.nodes.length,nodes:v.nodes.map(n => ({
                target: n.target.map(t => String(t).replace(/\[[^\]]*\]/g,'').replace(/[^a-zA-Z0-9_.# >:+~()*-]/g,'').slice(0,160)).join(' '),
                contrast: n.any.filter(c=>c.data && typeof c.data.contrastRatio==='number').map(c=>({
                  actual:c.data.contrastRatio, expected:c.data.expectedContrastRatio,
                  fg:/^#[0-9a-f]{3,8}$/i.test(c.data.fgColor)?c.data.fgColor:undefined,
                  bg:/^#[0-9a-f]{3,8}$/i.test(c.data.bgColor)?c.data.bgColor:undefined
                }))
              }))}));
            });
            for (const v of result) {
              record(advisories,phase,'axe '+v.id+' ('+v.impact+', '+v.count+' nodes)');
              for (const n of v.nodes) diagnostics.add(v.id + ': ' + n.target + ' ' + JSON.stringify(n.contrast));
            }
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
    // Public, offline browser-rendered visual review evidence, for PRs only.
    if (process.env.QA_VISUAL_DIR) {
      const output=process.env.QA_VISUAL_DIR;
      fs.mkdirSync(output,{recursive:true});
      const review=await browser.newContext({viewport:{width:1790,height:879},reducedMotion:'reduce',serviceWorkers:'block'});
      await review.route('**/*', route=> {
        const u=new URL(route.request().url());
        return u.origin===origin && ['GET','HEAD'].includes(route.request().method()) ? route.continue() : route.abort();
      });
      try {
        const p=await review.newPage();
        await p.goto(origin+'/projects.html',{waitUntil:'load'});
        await p.evaluate(async()=>{await document.fonts.ready;const im=document.querySelector('.project-directory-art img');im.loading='eager';await im.decode();});
        await p.locator('.project-directory-link').first().focus();
        await p.locator('.project-directory-layout').screenshot({path:path.join(output,'projects-desktop.png'),animations:'disabled'});
        await p.goto(origin+'/index.html',{waitUntil:'load'});
        await p.evaluate(async()=>{await document.fonts.ready; const im=document.querySelector('.cs-ribbon-art');im.loading='eager';await im.decode();});
        await p.locator('.cs-hero .cs-primary').screenshot({path:path.join(output,'hero-cta-desktop.png'),animations:'disabled'});
        await p.emulateMedia({reducedMotion:'no-preference'});
        await p.locator('.cs-hero .cs-primary').hover();
        await p.locator('.cs-hero .cs-primary').screenshot({path:path.join(output,'hero-cta-hover-desktop.png'),animations:'disabled'});
        await p.mouse.move(0,0);
        await p.emulateMedia({reducedMotion:'reduce'});
        for (const [sel,name] of [['.cs-network','countries'],['.cs-publications','publications'],['.cs-metrics','metrics'],['.cs-themes','themes'],['.cs-community','community']]) {
          await p.locator(sel).screenshot({path:path.join(output,name+'-desktop.png'),animations:'disabled'});
        }
        await p.setViewportSize({width:390,height:844});
        await p.locator('.cs-hero .cs-primary').screenshot({path:path.join(output,'hero-cta-mobile.png'),animations:'disabled'});
        await p.locator('.cs-network').screenshot({path:path.join(output,'countries-mobile.png'),animations:'disabled'});
        await p.goto(origin+'/projects.html',{waitUntil:'load'});
        await p.evaluate(async()=>{await document.fonts.ready;const im=document.querySelector('.project-directory-art img');im.loading='eager';await im.decode();});
        await p.locator('.project-directory-layout').screenshot({path:path.join(output,'projects-mobile.png'),animations:'disabled'});
        await p.close();
      } finally {await review.close();}
    }
  } finally { await browser.close(); }
  console.log('Browser checks completed: '+checked+'; rendered pages: '+candidates.length);
  for (const detail of [...diagnostics].sort().slice(0,100)) console.log('ACCESSIBILITY DETAIL: '+detail);
  for (const f of [...advisories].sort()) console.log('ADVISORY: '+f);
  for (const f of [...errors].sort()) console.error('ERROR: '+f);
  console.log(errors.size+' blocking browser findings; '+advisories.size+' advisory findings.');
  if (errors.size || advisories.size || checked !== candidates.length*6) process.exitCode=1;
}
main().catch(() => { console.error('Browser test infrastructure failed.'); process.exitCode=1; });
