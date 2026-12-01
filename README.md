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

> **Custom domain note:** `docs/.vitepress/config.mts` sets `base: '/kiln-docs/'` for project Pages URLs (`https://<user>.github.io/kiln-docs/`). If you configure a custom domain or user/org root repository (`<user>.github.io`), change `base` to `'/'`.
