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

## Update content

- `content.js`: featured project records, case studies, skills, publications and GitHub username.
- `index.html`: professional experience, Power Platform, research, education and contact copy.
- `styles.css`: responsive layout and light/dark theme.
- `assets/`: icons and any downloadable resume.

The GitHub repository explorer reads the public GitHub API only when a visitor clicks **Load repositories**. It supports pagination, timeouts, rate-limit errors and a direct GitHub fallback. It never uses a private token.

Featured content remains available when the GitHub API is unavailable. The project cards render with JavaScript; core experience, research, education and contact sections remain available without JavaScript.

## Content provenance and remaining details

Professional Java experience comes from **Ashutosh Lembhe CV.pdf**, uploaded to Drive on 23 October 2026. The original project resume supplies education, Power Platform outcomes, publications and certification links. The latest **Refactor Java Resume** chat supplies April–October 2026 research dates and GPU capacity-analysis details. Public repository READMEs were reviewed for the Spring Boot applications, messaging thesis and MOGON KI benchmarks.

The JPMorgan DOCX resume was recovered from the user's Downloads folder and used for the Java concurrency coursework. The Google and Microsoft variants have not been independently recovered. The newer October CV includes Java/Spring Boot professional experience and was used for the main employment copy.

The user confirmed completing an ONNX project through Udemy coursework and confirmed that there is no independent repository yet. The portfolio includes it as a completed course project. Course title, model/task, additional technologies and performance results were not supplied, so none are claimed. Further details can be added to the `onnx` record in `content.js`.

GPU capacity research is explicitly labelled as analytical work. The LULESH timings are measured CPU OpenMP results. Invalid LULESH MPI and exploratory IO500 results are identified accurately in the case study.

All `sources/` files in the parent workspace remain untouched.
