import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const kilnGrammar = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, './syntaxes/kiln.tmLanguage.json'), 'utf8'),
);

export default defineConfig({
  base: '/kiln-docs/',
  title: 'Kiln',
  description:
    'Write Minecraft mods once in clean, indentation-based .kiln files and compile to standalone Fabric & NeoForge projects across 1.21.1–1.21.5.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/kiln-docs/logo.svg' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Kiln — Write Minecraft Mods Once.' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Clean, indentation-based .kiln declarations compiled to standalone Fabric & NeoForge projects across 1.21.1–1.21.5.',
      },
    ],
    // Swap to 'https://docs.kilnmc.net/og-image.png' (and base: '/') when configuring docs.kilnmc.net
    ['meta', { property: 'og:image', content: 'https://luigichopper.github.io/kiln-docs/og-image.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://luigichopper.github.io/kiln-docs/og-image.png' }],
  ],

  markdown: {
    languages: [
      {
        ...kilnGrammar,
        name: 'kiln',
      },
    ],
  },

  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: 'Kiln Docs',
    },
    siteTitle: false,

    nav: [
      { text: 'Getting Started', link: '/getting-started/installation', activeMatch: '/getting-started/' },
      { text: 'Guides', link: '/guides/items-and-gear', activeMatch: '/guides/' },
      { text: 'Output Explorer', link: '/explorer', activeMatch: '/explorer' },
      { text: 'Reference', link: '/reference/declarations', activeMatch: '/reference/' },
      { text: 'Showcase', link: 'https://github.com/Luigichopper/kiln/tree/main/examples/rubymod' },
    ],

    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [
          { text: 'Installation & Editor Setup', link: '/getting-started/installation' },
          { text: 'Your First Mod', link: '/getting-started/first-mod' },
          { text: 'Architecture & Concepts', link: '/getting-started/concepts' },
          { text: 'Output Explorer', link: '/explorer' },
        ],
      },
      {
        text: 'Guides',
        collapsed: false,
        items: [
          { text: 'Items, Tools, Armor & Potions', link: '/guides/items-and-gear' },
          { text: 'Blocks, States & Machines', link: '/guides/blocks-and-machines' },
          { text: 'Fluids & Gases', link: '/guides/fluids-and-gases' },
          { text: 'Entities, Models & Trades', link: '/guides/entities-and-mobs' },
          { text: 'Worldgen, Biomes & Dimensions', link: '/guides/worldgen' },
          { text: 'Behavior Hooks & Global Events', link: '/guides/hooks-and-events' },
          { text: 'Networking, Player Data & UI', link: '/guides/networking-and-gui' },
          { text: 'Textures, Variants & Data Maps', link: '/guides/textures-and-variants' },
          { text: 'Config, Commands & Translations', link: '/guides/config-commands-and-lang' },
        ],
      },
      {
        text: 'Reference',
        collapsed: false,
        items: [
          { text: 'Declarations Index', link: '/reference/declarations' },
          { text: 'Support Matrix', link: '/reference/support-matrix' },
          { text: '8-Target Matrix', link: '/reference/target-matrix' },
          { text: 'CLI Commands', link: '/reference/cli' },
          { text: 'Limitations & FAQ', link: '/reference/faq' },
          { text: 'Roadmap', link: '/reference/roadmap' },
          { text: 'Changelog', link: '/reference/changelog' },
        ],
      },
    ],

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
    },

    editLink: {
      pattern: 'https://github.com/Luigichopper/kiln-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/Luigichopper/kiln' }],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Kiln — Declarative Minecraft Mod Compiler (Fabric & NeoForge 1.21.1–1.21.5)',
    },
  },
});
