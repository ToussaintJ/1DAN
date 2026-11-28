# Contributing

## Workflow

1. Branch off an up-to-date `main`:
   ```sh
   git switch main && git pull
   git switch -c feat/short-description
   ```
   Use a prefix: `feat/`, `fix/`, `chore/`, `docs/`, `refactor/`.
2. Commit using [Conventional Commits](https://www.conventionalcommits.org/):
   `feat: add tag filter`, `fix: close modal on escape`, `chore(deps): bump rxjs`.
3. Push and open a pull request against `main`. Fill in the PR template.
4. CI must pass (format check, lint, tests, production build).
5. **Squash and merge.** The PR title becomes the commit message on `main`, so keep it in Conventional Commit form.
6. The merge to `main` deploys the site automatically.

`main` is protected: no direct pushes, and every change goes through a PR.

## Local checks

A pre-commit hook (husky + lint-staged) runs ESLint and Prettier on staged files. To run the full CI suite locally:

```sh
npm run format:check && npm run lint && npm run test:ci && npm run build
```

## Tests

Unit tests use Jasmine and Karma and live next to the code as `*.spec.ts`. Add or update tests for any logic you change. Pure functions in `src/app/shared/` are the easiest place to start.

## Dependencies

Dependabot opens weekly update PRs. Angular major versions are excluded from it and should be upgraded deliberately with `ng update`.

## CI cost

This repo is designed to cost $0 in GitHub Actions:

- The repo is **public**, so standard GitHub-hosted runners are free with no minute limit. Making it private would bring the 2,000 free minutes/month cap and paid usage beyond it.
- Only standard `ubuntu-latest` runners are used. Never use "larger runners" (billed even on public repos); macOS/Windows would also consume minutes at a 10x/2x rate if the repo ever went private.
- Every job has a `timeout-minutes` cap, superseded CI runs are cancelled, and artifacts expire after a few days.
- CI runs on PRs only; the deploy workflow does the build on merge to `main`.
