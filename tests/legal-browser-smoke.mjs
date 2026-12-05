import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const base=process.env.SAFETY_BASE_URL || 'http://127.0.0.1:4173/Sails-P2P-Safety-Center';
const locales=[{prefix:'',marker:'REVIEW PREVIEW',auth:'Required settlement authorization',pending:'Pending / recovery / unresolved'}, {prefix:'/pt-BR',marker:'PRÉVIA PARA REVISÃO',auth:'Autorização de liquidação exigida',pending:'Pendente / recuperação / não resolvido'}, {prefix:'/es',marker:'VISTA PREVIA PARA REVISIÓN',auth:'Autorización de liquidación exigida',pending:'Pendiente / recuperación / no resuelto'}];
const slugs=['terms-of-use','privacy-policy','risk-disclosure'];
const browser=await chromium.launch({headless:true});
let checks=0;
try {
 for(const locale of locales) for(const width of [375,1280]) for(const theme of ['light','dark']) {
  const context=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
  await context.addInitScript(t=>localStorage.setItem('theme',t),theme);
  const page=await context.newPage();
  for(const slug of slugs){
   const url=base+locale.prefix+'/'+slug;
   const response=await page.goto(url,{waitUntil:'networkidle'});
   assert.equal(response?.status(),200,url);
   assert.ok((await page.locator('main').innerText()).includes(locale.marker),url+' missing localized preview marker');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,url+' overflow');
   for(const target of slugs) assert.ok(await page.locator('footer a[href="'+new URL(base).pathname+locale.prefix+'/'+target+'"]').count(),url+' missing footer link '+target);
   if(slug==='risk-disclosure'){
    const flow=page.locator('[data-legal-settlement-flow]');
    assert.equal(await flow.count(),1,url+' missing diagram');
    assert.ok(await flow.isVisible(),url+' hidden diagram');
    assert.ok((await flow.innerText()).includes(locale.auth),url+' missing authorization');
    assert.ok((await flow.innerText()).includes(locale.pending),url+' missing unresolved outcome');
    assert.equal(await flow.getAttribute('aria-hidden'),'true');
    assert.ok((await page.locator('main').innerText()).includes(locale.prefix?'Alternativa textual:':'Text alternative:'),url+' missing text alternative');
   }
   const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   assert.deepEqual(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],url+' accessibility violations');
   checks++;
  }
  await context.close();
 }
 console.log(JSON.stringify({status:'PASS',checks,locales:3,viewports:2,themes:2}));
} finally {await browser.close();}
