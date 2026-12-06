const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const app=fs.readFileSync('assets/js/app.js','utf8');
const code=app.slice(app.indexOf('  function bindContactForm()'),app.indexOf('  function renderOrganization()'));
async function test(mode,lang='en') {
 let handler, calls=0, resets=0; const button={disabled:false},status={textContent:''};
 const form={action:'https://formspree.io/f/mdezowbk',reportValidity:()=>mode!=='invalid',reset(){resets++},addEventListener(n,fn){handler=fn}};
 const ctx={lang,$:s=>s==='#consortium-contact'?form:s==='.form-status'?status:button,FormData:class{},fetch:async(url,opts)=>{calls++;assert.equal(url,form.action);assert.equal(opts.method,'POST');assert.equal(opts.headers.Accept,'application/json');if(mode==='network')throw Error();return {ok:mode!=='http',json:async()=>({ok:mode==='success'})}}};
 vm.runInNewContext(code+'\nbindContactForm();',ctx);
 await handler({preventDefault(){}});assert.equal(button.disabled,false);assert.equal(resets,mode==='success'?1:0);assert.equal(calls,mode==='invalid'?0:1);
 if(mode==='success')assert.match(status.textContent,lang==='sw'?/Asante/:/accepted/);else if(mode!=='invalid')assert.match(status.textContent,/could not confirm/);
}
(async()=>{for(const m of ['success','http','network','invalid','unconfirmed'])await test(m);await test('success','sw');console.log('Mock submission tests passed (no network requests).')})().catch(e=>{console.error(e);process.exit(1)});
