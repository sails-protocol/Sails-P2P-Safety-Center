// Staging verification; this is not publication authorization.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const config = require('../docusaurus.config');
const locales = ['en', 'pt-BR', 'es', 'fr', 'de'];
const slugs = ['terms-of-use', 'privacy-policy', 'risk-disclosure'];
const markers = {en:'REVIEW PREVIEW — NOT EFFECTIVE', 'pt-BR':'PRÉVIA PARA REVISÃO — NÃO VIGENTE', es:'VISTA PREVIA PARA REVISIÓN — NO VIGENTE', fr:'APERÇU POUR EXAMEN — NON EN VIGUEUR', de:'VORSCHAU ZUR PRÜFUNG — NICHT IN KRAFT'};
for (const locale of locales) {
  const prefix = locale === 'en' ? '' : locale + '/';
  for (const slug of slugs) {
    const source = path.join(root, locale === 'en' ? 'src/pages' : 'i18n/' + locale + '/docusaurus-plugin-content-pages', slug + '.md');
    const text = fs.readFileSync(source, 'utf8');
    assert.ok(text.includes(markers[locale]), 'Missing draft marker ' + locale + ':' + slug);
    const route = path.join(root, 'build', prefix, slug);
    const page = [route + '.html', path.join(route, 'index.html')].find(p => fs.existsSync(p));
    assert.ok(page, 'Missing route ' + locale + ':' + slug);
    const html = fs.readFileSync(page, 'utf8');
    assert.ok(html.includes(markers[locale]), 'Missing localized draft marker in HTML ' + locale + ':' + slug);
    for (const target of slugs) assert.ok(html.includes('href="' + config.baseUrl + prefix + target + '"'), 'Missing localized footer link ' + locale + ':' + target);
  }
}
console.log('PASS: ' + locales.length * slugs.length + ' staged legal pages and localized footer links');
