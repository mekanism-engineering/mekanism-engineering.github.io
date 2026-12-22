// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fs from 'node:fs';
import rehypeTables from './src/lib/rehype-tables.mjs';
import rehypeFeatures from './src/lib/rehype-features.mjs';
import { SITE, BASE } from './site.config.mjs';

const sidebarFile = new URL('./src/data/sidebar.json', import.meta.url);
const machines = fs.existsSync(sidebarFile) ? JSON.parse(fs.readFileSync(sidebarFile, 'utf8')) : [];

// Visitor counter: GoatCounter (no cookies, no consent banner). Empty = no counter.
export const GOATCOUNTER = 'mekanism-engineering-wiki';

export default defineConfig({
  site: SITE,
  base: BASE || '/',
  trailingSlash: 'always',
  // old addresses (links in the changelog, the guides and elsewhere)
  redirects: {
    '/industrial-fluid-pump/': '/large-fluid-pump/',
    '/fr/industrial-fluid-pump/': '/fr/large-fluid-pump/',
    '/quantum-ore-refinery/structure/': '/quantum-ore-refinery/',
    '/fr/quantum-ore-refinery/structure/': '/fr/quantum-ore-refinery/',
  },
  markdown: { rehypePlugins: [rehypeTables, rehypeFeatures] },
  integrations: [
    starlight({
      title: 'Mekanism: Engineering',
      // English at the root, French under /fr/ (pages from scripts/import-wiki.mjs and src/content/docs/fr); a menu in the
      // header switches between them, and a page missing in French shows the English one with a notice
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' }, fr: { label: 'Français', lang: 'fr' } },
      description: 'The complete wiki of Mekanism: Engineering, an addon for Mekanism: remote mining, whole-chain ore refining, quantum networks and precise logistics.',
      logo: { src: './src/assets/logo.png', alt: 'Mekanism: Engineering' },
      favicon: '/favicon.png',
      social: [
        { icon: 'gitlab', label: 'GitLab', href: 'https://gitlab.com/enzodr/mekanism-engineering' },
      ],
      customCss: [
        '@fontsource-variable/space-grotesk',
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/theme.css',
        './src/styles/motion.css',
        './src/styles/block.css',
        './src/styles/sheet.css',
        './src/styles/wiki.css',
      ],
      // a machine page has no side menu and no "On this page" (src/lib/item-page.mjs lays it out)
      routeMiddleware: './src/routeData.ts',
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        PageTitle: './src/components/PageTitle.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Footer: './src/components/Footer.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      head: GOATCOUNTER ? [{
        tag: 'script',
        attrs: { 'data-goatcounter': `https://${GOATCOUNTER}.goatcounter.com/count`, async: true, src: 'https://gc.zgo.at/count.js' },
      }] : [],
      lastUpdated: false,
      // code blocks keep their lines (the refinery's layer drawing is a grid): a long line scrolls sideways
      expressiveCode: { defaultProps: { wrap: false } },
      pagination: true,
      // the search is the site's own (src/components/SearchDialog.astro)
      pagefind: false,
      sidebar: [
        {
          label: 'Start here', translations: { fr: 'Commencer ici' },
          items: [
            'overview',
            'getting-started',
            { label: 'Guides', translations: { fr: 'Tutos' }, items: [{ autogenerate: { directory: 'guides' } }] },
            'faq',
          ],
        },
        // one group per machine family, written by scripts/import-wiki.mjs
        { label: 'Machines', translations: { fr: 'Machines' }, items: machines },
        { label: 'Reference', translations: { fr: 'Référence' }, items: ['crafting', 'in-game-texts', 'configuration', 'jei-jade-wthit'] },
        { label: 'Changelog', translations: { fr: 'Notes de version' }, collapsed: true, items: [{ autogenerate: { directory: 'changelog' } }] },
      ],
    }),
  ],
});
