# Kiln Documentation (`kiln-docs`)

Documentation website for **[Kiln](https://github.com/Luigichopper/kiln)** powered by [VitePress](https://vitepress.dev/) and deployed via GitHub Pages.

## Local Development

```bash
npm install
npm run docs:dev
```

Open `http://localhost:5173/kiln-docs/` in your browser.

To run a full production build (including dead-link checking):

```bash
npm run docs:build
npm run docs:preview
```

## GitHub Pages Deployment

1. Push this repository to GitHub (for example `Luigichopper/kiln-docs`, branch `main`).
2. In your GitHub repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will build `docs/.vitepress/dist` and publish the site on every push to `main`.

## Custom Domain (`docs.kilnmc.net`)

To publish on `https://docs.kilnmc.net`:

1. At your domain registrar, add a `CNAME` DNS record for `docs` pointing to `luigichopper.github.io`.
2. Create `docs/public/CNAME` containing a single line:
   ```text
   docs.kilnmc.net
   ```
3. In `docs/.vitepress/config.mts`:
   - Change `base: '/kiln-docs/'` to `base: '/'`.
   - Change the favicon href to `'/logo.svg'` and `og:image` / `twitter:image` URLs to `'https://docs.kilnmc.net/og-image.png'`.
4. Commit and push to `main`, then verify **Settings → Pages → Custom domain** shows `docs.kilnmc.net` and enable **Enforce HTTPS**.

## Versioning Docs (For Future Language Releases)

Current docs live at the site root (`/`). Before making breaking syntax or reference changes for a future release (e.g. `v0.2`):

1. Freeze the outgoing docs into a snapshot directory:
   ```bash
   npm run docs:version -- v0.1
   ```
   This copies `getting-started/`, `guides/`, `reference/`, and `explorer.md` into `docs/v0.1/` and rewrites internal links automatically.
2. Add the frozen version to `ARCHIVED_VERSIONS` in `docs/.vitepress/versions.ts` and bump `CURRENT_VERSION` to the new release.
3. Run `npm run docs:build` to verify sidebars, version selector links, and zero dead links.


