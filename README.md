# Ashutosh Lembhe — Portfolio

A responsive, interactive portfolio centred on Java and distributed systems, with separate Power Platform experience, HPC/GPU research, projects, skills, education and publications.

## Run locally

Requires Node.js 20 or newer. No packages need to be installed.

```sh
npm run dev
```

Open http://127.0.0.1:4173. To validate and build:

```sh
npm run check
npm run build
```

The deployable site is in `dist/`. Relative asset paths support both a GitHub user site and a repository project site.

## GitHub Pages

1. Create a public repository named `ashutoshlembhe.github.io` for the user site, or use a new repository named `portfolio` for a project site.
2. Push this folder's contents to its `main` branch.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
4. The included `.github/workflows/pages.yml` validates, builds and deploys on a push to `main`. If it ran before Pages was enabled, rerun it from **Actions**.
5. Use the site URL reported by the successful deployment.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
