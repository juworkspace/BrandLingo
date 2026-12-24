# BrandLingo

BrandLingo is an English-language companion to the term paper *The linguistic influence of branding in modern English*. It presents twelve documented lexical senses, twelve advertising slogans, research charts and a self-marking language challenge.

## Stack

React, TypeScript and Vite, with CSS, Lucide, Chart.js and local fonts. The site uses typed local data. Challenge progress is stored in the browser.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The production site is written to `dist/`. Serve that directory over HTTP to preview the static output.

## Publish with GitHub Pages

1. Place the project files, including `.github/`, at the root of a GitHub repository.
2. Open **Settings → Pages** and set the source to **GitHub Actions**.
3. Push to `main` or run **Deploy BrandLingo to GitHub Pages** from the Actions tab.

The workflow installs locked dependencies, builds the app and publishes `dist/`. Vite emits relative asset paths and the app uses hash routes, so the same build works at the domain root and under a repository path.
