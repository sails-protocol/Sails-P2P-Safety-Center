import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const base=process.env.SAFETY_BASE_URL || 'http://127.0.0.1:4173/Sails-P2P-Safety-Center';
const locales=[['','Privacy and data transparency','Your device'],['/pt-BR','Privacidade e transparência de dados','Seu dispositivo'],['/es','Privacidad y transparencia de datos','Su dispositivo'],['/fr','Confidentialité et transparence des données','Votre appareil'],['/de','Datenschutz und Datentransparenz','Dein Gerät']];
const browser=await chromium.launch({headless:true});
let checks=0;
try {
 for(const [prefix,title,device] of locales) for(const width of [375,1280]) for(const theme of ['light','dark']){
  const context=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
  await context.addInitScript(t=>localStorage.setItem('theme',t),theme);
  const page=await context.newPage();
  const url=base+prefix+'/guides/identidade/privacidade-e-transparencia';
  assert.equal((await page.goto(url,{waitUntil:'networkidle'}))?.status(),200,url);
  assert.ok((await page.locator('main').innerText()).includes(title),url);
  const flow=page.locator('[data-privacy-data-flow]');
  assert.equal(await flow.count(),1,url);
  assert.ok(await flow.isVisible(),url);
  assert.equal(await flow.getAttribute('aria-hidden'),'true');
  assert.ok((await flow.innerText()).includes(device),url);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,url+' overflow');
  const link=page.locator('main a').filter({hasText:/Privacy Policy|Política de Privacidade|Política de Privacidad|Politique de confidentialité|Datenschutzerklärung/});
  assert.equal(await link.count(),1,url+' privacy link');
  const href=await link.getAttribute('href');
  assert.equal(new URL(href,url).pathname,new URL(base).pathname+prefix+'/privacy-policy',url+' locale privacy link');
  assert.equal((await page.request.get(new URL(href,url).href)).status(),200,url+' privacy target');
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  assert.deepEqual(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],url);
  checks++;await context.close();
 }
 console.log(JSON.stringify({status:'PASS',checks}));
} finally {await browser.close();}
