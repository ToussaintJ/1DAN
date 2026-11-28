# 1DAN

[![CI](https://github.com/ToussaintJ/1DAN/actions/workflows/ci.yml/badge.svg)](https://github.com/ToussaintJ/1DAN/actions/workflows/ci.yml)
[![Deploy](https://github.com/ToussaintJ/1DAN/actions/workflows/deploy.yml/badge.svg)](https://github.com/ToussaintJ/1DAN/actions/workflows/deploy.yml)

Judo technique reference for the 1st dan program: techniques grouped by family, searchable by tag, with video demonstrations.

Live site: https://toussaintj.github.io/1DAN/

## Getting started

Requires Node 24 (see `.nvmrc`).

```sh
npm ci
npm start        # dev server at http://localhost:4200
```

## Scripts

| Command                | What it does                             |
| ---------------------- | ---------------------------------------- |
| `npm start`            | Dev server with live reload              |
| `npm test`             | Unit tests in watch mode (Chrome)        |
| `npm run test:ci`      | Unit tests once, headless, with coverage |
| `npm run lint`         | ESLint (angular-eslint)                  |
| `npm run format`       | Format everything with Prettier          |
| `npm run format:check` | Check formatting without writing         |
| `npm run build`        | Production build to `dist/judo-app`      |

## Deployment

Merging to `main` triggers the **Deploy to GitHub Pages** workflow, which builds the app and publishes it. Nothing build-related is committed to the repo.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
