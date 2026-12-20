'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const root = process.cwd();
const out = process.env.PREVIEW_DIR;
const origin = 'http://127.0.0.1:8765';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function category(p) {
 if (p === 'index.html') return 0;
 if (['about.html','organization.html','sites.html'].includes(p) || p.startsWith('country-')) return 1;
 if (p.startsWith('project-') || ['projects.html','research.html','pathology.html','data-core.html','facilities.html'].includes(p)) return 2;
 if (['programs.html','keaap.html','zamdapp.html','trmtrip.html','zamdapp/amtrip/index.html'].includes(p)) return 3;
 if (p.startsWith('profile-') || ['team.html','training.html'].includes(p)) return 4;
 if (['publications.html','news.html'].includes(p)) return 5;
 return 6;
}
const names = ['Home','Consortium & countries','Research & facilities','Programs','People & training','Publications & news','Contact & policies'];
const preferred={ 'index.html':0,'about.html':0,'organization.html':1,'sites.html':2,'country-zambia.html':3,'country-tanzania.html':4,'country-united-states.html':5,'research.html':0,'projects.html':1,'programs.html':0,'team.html':0,'training.html':1,'publications.html':0,'news.html':1,'contact.html':0};
const pages = fs.readdirSync(root).filter(f=>f.endsWith('.html')).concat(['zamdapp/amtrip/index.html']).filter(f=>fs.existsSync(path.join(root,f)) && /data-page="/.test(fs.readFileSync(path.join(root,f),'utf8'))).sort((a,b)=>category(a)-category(b)||(preferred[a]??99)-(preferred[b]??99)||a.localeCompare(b));
if(pages.length!==64) throw Error('Unexpected rendered page count: '+pages.length);
fs.mkdirSync(path.join(out,'desktop-full'),{recursive:true});fs.mkdirSync(path.join(out,'mobile-full'),{recursive:true});fs.mkdirSync(path.join(out,'gallery-images'),{recursive:true});
(async()=>{
 const b = await chromium.launch({headless:true});
 const ctx = await b.newContext({viewport:{width:1440,height:960},deviceScaleFactor:1,serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());return u.origin===origin && ['GET','HEAD'].includes(r.request().method()) ? r.continue() : r.abort();});
 const details=[];
 const page=await ctx.newPage();let external=0;
 page.on('request',r=>{if(new URL(r.url()).origin!==origin)external++});
 for (const [i,f] of pages.entries()) {
   const id=String(i+1).padStart(2,'0')+'-'+f.replace(/\.html$/,'').replace(/\//g,'-');
   const item={id,file:f,category:category(f),title:''};
   for(const [type,w,h] of [['desktop',1440,960],['mobile',390,844]]){
     await page.setViewportSize({width:w,height:h});
     await page.goto(origin+'/'+f,{waitUntil:'load',timeout:30000});
     await page.evaluate(async()=>{document.querySelectorAll('img[loading="lazy"]').forEach(i=>i.loading='eager');await document.fonts.ready;await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));window.scrollTo(0,0);});
     const q=await page.evaluate(()=>({h1:document.querySelector('main h1')?.textContent.trim(),width:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth, height:document.documentElement.scrollHeight}));
     if(!q.h1||q.width>q.viewport+2)throw Error('Rendering failed for '+f+' '+type);
     item.title=q.h1;item[type+'Height']=q.height;
     await page.screenshot({path:path.join(out,'gallery-images',id+'-'+type+'.jpg'),type:'jpeg',quality:86,animations:'disabled',caret:'hide'});
     await page.screenshot({path:path.join(out,type+'-full',id+'.jpg'),type:'jpeg',quality:82,fullPage:true,animations:'disabled',caret:'hide'});
   }
   details.push(item);
   console.log('Captured '+(i+1)+' / '+pages.length+' '+f);
 }
 if(external) throw Error('Unexpected external requests: '+external);
 await ctx.close();
 const pdfctx=await b.newContext({viewport:{width:1200,height:780}});
 const pdf=await pdfctx.newPage();
 const css=`@page{size:14in 9.5in;margin:0;}*{box-sizing:border-box}html,body{margin:0;background:white;color:#15171c;font-family:Arial,sans-serif} .sheet{width:14in;height:9.5in;padding:.35in .44in .28in;page-break-after:always;display:flex;flex-direction:column;gap:.13in;overflow:hidden} .sheet:last-child{page-break-after:auto} header{display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid #a9b4cc;padding-bottom:10px;gap:25px} h1{font-size:23pt;line-height:1.1;margin:0;max-width:10.5in} header span{font-size:11pt;color:#0034df;white-space:nowrap} .path{font-size:10pt;margin:0;color:#535a67} .captures{display:grid;grid-template-columns: minmax(0,1fr) 3.05in;gap:.2in;flex:1;min-height:0;align-items:start} figure{margin:0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:7px} figcaption{font-size:10pt;font-weight:bold;color:#363d49;align-self:flex-start} img{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #cfd6df} .desktop img{max-height:6.42in} .mobile img{max-height:6.42in;width:auto;max-width:100%} footer{display:flex;justify-content:space-between;font-size:10pt;color:#535a67;border-top:1px solid #d1d5df;padding-top:8px;margin-top:auto} .cover{gap:20px;padding:.65in} .cover h1{font-size:42pt;line-height:1.08;max-width:11in;color:#080a10} .cover .subtitle{font-size:17pt;line-height:1.4;max-width:10.5in} .cover img{width:11.8in;max-height:5.3in;object-fit:contain;object-position:left center;border:0} .toc{display:grid;grid-template-columns:1fr 1fr;gap:.18in .4in;font-size:11pt;line-height:1.3}.toc section{break-inside:avoid}.toc h2{font-size:14pt;color:#0034df;margin:0 0 5px}.toc a{color:#111;text-decoration:none;display:flex;gap:12px;justify-content:space-between}.toc a span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.toc ul{padding:0;margin:0;list-style:none}.toc li{padding:2px 0;border-bottom:1px solid #ddd}.tocpage h1{font-size:28pt}.tocpage .toc{flex:1}`;
 const cover=`<section class="sheet cover"><span style="color:#0034df;font-weight:bold">V0.15 · SCIENTIFIC DISCOVERY · DESIGN REVIEW</span><h1>HIV-Associated Cancer Research Consortium</h1><p class="subtitle">Desktop and mobile captures of every rendered page. English edition. Captured from the reviewed draft source in Chromium. The live website is unchanged.</p><img src="gallery-images/${details[0].id}-desktop.jpg"><footer><span>Visual review before publication</span><span>64 rendered pages · one legacy redirect</span></footer></section>`;
 const groups=names.map((n,i)=>({name:n,items:details.filter(d=>d.category===i)}));
 const list=gs=>gs.map(g=>`<section><h2>${esc(g.name)} (${g.items.length})</h2><ul>${g.items.map(d=>`<li><a href="#${d.id}"><span>${esc(d.title)}</span><span>${details.indexOf(d)+4}</span></a></li>`).join('')}</ul></section>`).join('');
 const toc=`<section class="sheet tocpage"><h1>Page index</h1><p>Click a title in the PDF to jump directly to its preview. Separate full-length screenshots are available in the image archive.</p><div class="toc">${list(groups.filter(g=>g.name!=='People & training'))}</div><footer><span>Visual review · contents</span><span>2</span></footer></section><section class="sheet tocpage"><h1>People & training index</h1><div class="toc">${list([{name:'Directories and profiles',items:groups[4].items.slice(0,14)},{name:'Individual profiles, continued',items:groups[4].items.slice(14)}])}</div><footer><span>Visual review · contents</span><span>3</span></footer></section>`;
 const main=details.map((d,i)=>`<section class="sheet" id="${d.id}"><header><h1>${esc(d.title)}</h1><span>${esc(names[d.category])}</span></header><p class="path">${esc(d.file)}</p><div class="captures"><figure class="desktop"><figcaption>Desktop · 1440 × 960</figcaption><img src="gallery-images/${d.id}-desktop.jpg"></figure><figure class="mobile"><figcaption>Mobile · 390 × 844</figcaption><img src="gallery-images/${d.id}-mobile.jpg"></figure></div><footer><span>v0.15 · first viewport · full capture in image archive</span><span>${i+4} / ${details.length+3}</span></footer></section>`).join('');
 fs.writeFileSync(path.join(out,'gallery.html'),'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Consortium v0.15 visual review</title><style>'+css+'</style></head><body>'+cover+toc+main+'</body></html>');
 await pdf.goto(pathToFileURL(path.join(out,'gallery.html')).href,{waitUntil:'load'});
 await pdf.evaluate(async()=>{await Promise.all(Array.from(document.images).map(i=>i.decode()));});
 await pdf.pdf({path:path.join(out,'HIV-Cancer-Research-Consortium-v0.15-visual-review.pdf'),printBackground:true,preferCSSPageSize:true,outline:true});
 fs.writeFileSync(path.join(out,'page-index.json'),JSON.stringify(details,null,2));
 console.log('Verified '+details.length+' pages, '+details.length*2+' first-view and '+details.length*2+' full-page screenshots, no external requests.');
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
