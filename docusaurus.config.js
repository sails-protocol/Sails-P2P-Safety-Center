// @ts-check
const config = {
  title: 'Sails P2P Safety Center',
  tagline: 'Safer peer-to-peer trading starts with better information',
  favicon: 'img/favicon.svg',
  url: 'https://sails-protocol.github.io',
  baseUrl: '/Sails-P2P-Safety-Center/',
  customFields: {knowledgeBaseUrl: '/Sails-P2P-Safety-Center/'},
  organizationName: 'sails-protocol',
  projectName: 'Sails-P2P-Safety-Center',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en', 'pt-BR', 'es', 'fr', 'de'], localeConfigs: {en: {label: 'English'}, 'pt-BR': {label: 'Português'}, es: {label: 'Español'}, fr: {label: 'Français'}, de: {label: 'Deutsch'}}},
  presets: [['classic', {
    docs: {routeBasePath: 'guides', sidebarPath: './sidebars.js'},
    blog: false,
    theme: {customCss: './src/css/custom.css'}
  }]],
  themeConfig: {
    navbar: {title: 'Sails Safety Center', items: [
      {to: '/', label: 'Home', position: 'left', activeBaseRegex: '^/Sails-P2P-Safety-Center(?:/(?:pt-BR|es|fr|de))?/?$'},
      {type: 'docSidebar', sidebarId: 'safetySidebar', position: 'left', label: 'Guides'},
      {to: '/search', label: 'Search', position: 'right', className: 'navbar-search-icon'},
      {type: 'localeDropdown', position: 'right'},
      {href: 'https://github.com/sails-protocol/Sails-P2P-Safety-Center', label: 'GitHub', position: 'right'}
    ]},
    footer: {style: 'dark', links: [
      {title: 'Safety', items: [{label: 'Start here', to: '/guides/'}, {label: 'Third-party payments', to: '/guides/pagamentos/terceiros'}]},
      {title: 'Legal', items: [{label: 'Terms of Use', to: '/terms-of-use'}, {label: 'Privacy Policy', to: '/privacy-policy'}, {label: 'Risk Disclosure', to: '/risk-disclosure'}]},
      {title: 'Project', items: [{label: 'Safety Center repository', href: 'https://github.com/sails-protocol/Sails-P2P-Safety-Center'}, {label: 'Sails Protocol — code and technical documentation', href: 'https://github.com/sails-protocol/Sails-Protocol'}]}
    ], copyright: `© ${new Date().getFullYear()} Sails Protocol. Educational content, not a settlement guarantee.`},
    colorMode: {defaultMode: 'dark', respectPrefersColorScheme: true},
  },
};
module.exports = config;
