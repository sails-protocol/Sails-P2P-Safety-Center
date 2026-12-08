import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const base = process.env.SAFETY_BASE_URL || 'http://127.0.0.1:4173/Sails-P2P-Safety-Center';
const locales = [
  {prefix:'', label:'Search guides', empty:'No results found', error:'Search index unavailable', loading:'Loading guides…'},
  {prefix:'/pt-BR', label:'Buscar guias', empty:'Nenhum resultado encontrado', error:'A pesquisa está indisponível', loading:'Carregando guias…'},
  {prefix:'/es', label:'Buscar guías', empty:'No se encontraron resultados', error:'La búsqueda no está disponible', loading:'Cargando guías…'},
  {prefix:'/fr', label:'Rechercher des guides', empty:'Aucun résultat trouvé', error:'L’index de recherche est indisponible', loading:'Chargement des guides…'},
  {prefix:'/de', label:'Leitfäden durchsuchen', empty:'Keine Ergebnisse gefunden', error:'Der Suchindex ist nicht verfügbar', loading:'Leitfäden werden geladen…'}
];
const browser = await chromium.launch({headless:true});
let checks = 0;
try {
  for (const locale of locales) {
    const context = await browser.newContext({viewport:{width:375,height:812}});
    const page = await context.newPage();
    const response = await page.goto(base + locale.prefix + '/search', {waitUntil:'networkidle'});
    assert.equal(response?.status(), 200, 'Localized search page status');
    assert.equal(await page.locator('h1').innerText(), locale.label);
    const input = page.locator('input#safety-search');
    assert.equal(await input.count(), 1);
    assert.equal(await page.locator('label[for="safety-search"]').count(), 1);
    assert.equal(await input.getAttribute('autofocus'), null, 'Search does not force the mobile keyboard open');
    assert.equal(await page.locator('.safety-search-field svg[aria-hidden="true"]').count(), 1, 'Search icon is decorative and present');
    await input.focus();
    assert.equal(await input.evaluate(el => document.activeElement === el), true, 'Search input accepts keyboard focus');
    const focus = await input.evaluate(el => ({color:getComputedStyle(el).outlineColor, width:getComputedStyle(el).outlineWidth, style:getComputedStyle(el).outlineStyle}));
    assert.equal(focus.width, '2px');
    assert.equal(focus.style, 'solid');
    assert.notEqual(focus.color, 'rgb(0, 0, 0)', 'Keyboard focus has an explicit visible theme color');
    await page.keyboard.type('comprovantes');
    assert.equal(await input.inputValue(), 'comprovantes', 'Search accepts keyboard typing');
    await page.locator('.safety-search-results a').first().waitFor();
    assert.ok(await page.locator('.safety-search-results a').count() > 0, 'Index search results');
    const result = page.locator('.safety-search-results a').first();
    assert.match(await result.getAttribute('href'), /\/guides\//);
    assert.notEqual(await result.getAttribute('target'), '_blank', 'Internal guide results stay in the current tab');
    await input.fill('zzz-no-matching-guide-928374');
    await page.getByText(locale.empty, {exact:true}).waitFor();
    assert.equal(await page.locator('main a[href$="/guides/"]').count() + await page.locator('main a[href$="/guides"]').count(), 1, 'Empty search offers a route back to guides');
    checks += 3;
    await context.close();

    const brokenContext = await browser.newContext({viewport:{width:375,height:812}});
    await brokenContext.route('**/knowledge/index.json', route => route.fulfill({status:503, contentType:'application/json', body:'{}'}));
    const brokenPage = await brokenContext.newPage();
    assert.equal((await brokenPage.goto(base + locale.prefix + '/search', {waitUntil:'networkidle'}))?.status(), 200);
    await brokenPage.locator('[role="alert"]').getByText(locale.error, {exact:false}).waitFor();
    assert.equal(await brokenPage.locator('.safety-search-results a').count(), 0);
    checks++;
    await brokenContext.close();
    // Deterministic delayed response proves the visible loading state and its transition.
    const delayedContext = await browser.newContext({viewport:{width:375,height:812}});
    let releaseIndex;
    const indexGate = new Promise(resolve => {releaseIndex = resolve;});
    await delayedContext.route('**/knowledge/index.json', async route => {
      await indexGate;
      await route.continue();
    });
    const delayedPage = await delayedContext.newPage();
    await delayedPage.goto(base + locale.prefix + '/search', {waitUntil:'domcontentloaded'});
    await delayedPage.getByRole('status').getByText(locale.loading, {exact:true}).waitFor();
    releaseIndex();
    await delayedPage.getByRole('status').waitFor({state:'detached'});
    await delayedContext.close();
    checks++;

    // Title-only and body-only matches must both be discoverable in the current locale.
    const matchContext = await browser.newContext({viewport:{width:375,height:812}});
    await matchContext.route('**/knowledge/index.json', route => route.fulfill({status:200, contentType:'application/json', body:JSON.stringify({guides:[
      {locale:locale.prefix === '' ? 'en' : locale.prefix.slice(1),title:'unique-title-93812',content:'ordinary body',url:'https://sails-protocol.github.io/Sails-P2P-Safety-Center/guides/title-test'},
      {locale:locale.prefix === '' ? 'en' : locale.prefix.slice(1),title:'ordinary title',content:'unique-body-47193',url:'https://sails-protocol.github.io/Sails-P2P-Safety-Center/guides/body-test'}
    ]})}));
    const matchPage = await matchContext.newPage();
    await matchPage.goto(base + locale.prefix + '/search', {waitUntil:'networkidle'});
    await matchPage.locator('#safety-search').fill('unique-title-93812');
    await matchPage.locator('.safety-search-results a[href$="/title-test"]').waitFor();
    assert.equal(await matchPage.locator('.safety-search-results a').count(), 1);
    await matchPage.locator('#safety-search').fill('unique-body-47193');
    await matchPage.locator('.safety-search-results a[href$="/body-test"]').waitFor();
    assert.equal(await matchPage.locator('.safety-search-results a').count(), 1);
    checks += 2;
    await matchContext.close();

  }
  console.log(JSON.stringify({status:'PASS',checks,locales:locales.length,scenarios:['results','no-results','index-failure','loading','title-match','content-match']}));
} finally {
  await browser.close();
}
