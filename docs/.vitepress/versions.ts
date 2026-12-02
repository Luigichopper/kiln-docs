import type { DefaultTheme } from 'vitepress';

export interface DocVersion {
  id: string;
  label: string;
  mcRange: string;
  /** URL path prefix without trailing slash (`''` for current root, `'/v0.1'` for archived). */
  prefix: string;
  latest?: boolean;
}

export const CURRENT_VERSION: DocVersion = {
  id: 'v0.1',
  label: 'v0.1 (Current)',
  mcRange: 'MC 1.21.1–1.21.5',
  prefix: '',
  latest: true,
};

/**
 * Frozen documentation snapshots hosted side-by-side under `docs/<id>/`.
 *
 * When releasing v0.2:
 *   1. Run `npm run docs:version -- v0.1`
 *   2. Add `{ id: 'v0.1', label: 'v0.1', mcRange: 'MC 1.21.1–1.21.5', prefix: '/v0.1' }` here
 *   3. Update `CURRENT_VERSION` above to `v0.2`
 */
export const ARCHIVED_VERSIONS: DocVersion[] = [];

export function buildSidebar(prefix = ''): DefaultTheme.SidebarItem[] {
  const p = prefix.replace(/\/$/, '');
  return [
    {
      text: 'Getting Started',
      collapsed: false,
      items: [
        { text: 'Installation & Editor Setup', link: `${p}/getting-started/installation` },
        { text: 'Your First Mod', link: `${p}/getting-started/first-mod` },
        { text: 'Architecture & Concepts', link: `${p}/getting-started/concepts` },
        { text: 'Output Explorer', link: `${p}/explorer` },
      ],
    },
    {
      text: 'Guides',
      collapsed: false,
      items: [
        { text: 'Items, Tools, Armor & Potions', link: `${p}/guides/items-and-gear` },
        { text: 'Blocks, States & Machines', link: `${p}/guides/blocks-and-machines` },
        { text: 'Fluids & Gases', link: `${p}/guides/fluids-and-gases` },
        { text: 'Entities, Models & Trades', link: `${p}/guides/entities-and-mobs` },
        { text: 'Worldgen, Biomes & Dimensions', link: `${p}/guides/worldgen` },
        { text: 'Behavior Hooks & Global Events', link: `${p}/guides/hooks-and-events` },
        { text: 'Networking, Player Data & UI', link: `${p}/guides/networking-and-gui` },
        { text: 'Textures, Variants & Data Maps', link: `${p}/guides/textures-and-variants` },
        { text: 'Config, Commands & Translations', link: `${p}/guides/config-commands-and-lang` },
        { text: 'Plugins & Writing a Plugin', link: `${p}/guides/plugins` },
      ],
    },
    {
      text: 'Reference',
      collapsed: false,
      items: [
        { text: 'Declarations Index', link: `${p}/reference/declarations` },
        { text: 'Support Matrix', link: `${p}/reference/support-matrix` },
        { text: '8-Target Matrix', link: `${p}/reference/target-matrix` },
        { text: 'CLI Commands', link: `${p}/reference/cli` },
        { text: 'Limitations & FAQ', link: `${p}/reference/faq` },
        { text: 'Roadmap', link: `${p}/reference/roadmap` },
        { text: 'Changelog', link: `${p}/reference/changelog` },
      ],
    },
  ];
}

export function buildAllSidebars(): DefaultTheme.SidebarMulti {
  const map: DefaultTheme.SidebarMulti = {
    '/': buildSidebar(''),
  };
  for (const v of ARCHIVED_VERSIONS) {
    if (v.prefix) {
      map[`${v.prefix}/`] = buildSidebar(v.prefix);
    }
  }
  return map;
}

export function buildVersionNav(): DefaultTheme.NavItemWithChildren {
  const versionItems: DefaultTheme.NavItemWithLink[] = [
    {
      text: `${CURRENT_VERSION.label} — ${CURRENT_VERSION.mcRange}`,
      link: '/',
    },
    ...ARCHIVED_VERSIONS.map((v) => ({
      text: `${v.label} — ${v.mcRange}`,
      link: `${v.prefix}/`,
    })),
  ];

  return {
    text: CURRENT_VERSION.id,
    items: [
      {
        text: 'Language Versions',
        items: versionItems,
      },
      {
        text: 'Release Notes',
        items: [
          { text: 'Changelog', link: '/reference/changelog' },
          { text: 'Roadmap', link: '/reference/roadmap' },
        ],
      },
    ],
  };
}
