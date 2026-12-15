# Angular Quest

Angular Quest is a learning platform for studying Angular. It is built during the RS School Angular course (2026 Q4).

## Tech stack

- [Angular](https://angular.dev/) 22 with standalone components
- TypeScript 6
- SCSS for styles, with design tokens in `src/styles/tokens.scss`
- [Vitest](https://vitest.dev/) with jsdom for unit tests
- ESLint ([angular-eslint](https://github.com/angular-eslint/angular-eslint)) and Prettier for code quality
- Husky and lint-staged for pre-commit checks

## Project structure

```text
src/
├── app/
│   ├── core/       # Singleton services, models, guards, interceptors
│   ├── features/   # Feature views and pages
│   ├── layouts/    # Layout shells
│   └── shared/     # Reusable components, pipes, directives and mock data
├── styles/         # Global styles and design tokens
├── index.html
└── main.ts
public/             # Static assets, copied as-is into the build
```

## Getting started

### Prerequisites

- Node.js `^22.22.3`, `^24.15.0` or `>=26.0.0` (the versions the Angular CLI supports)
- npm 11 (the version pinned in `packageManager`)

### Installation

```bash
git clone https://github.com/stsTom/angular-quest.git
cd angular-quest
npm install
```

`npm install` also runs the `prepare` script, which sets up the Husky Git hooks.

### Run locally

```bash
npm start
```

Then open http://localhost:4200/. The app reloads when you change a source file.

## npm scripts

| Script             | Command                                        | What it does                                                           |
| ------------------ | ---------------------------------------------- | ---------------------------------------------------------------------- |
| `npm start`        | `ng serve`                                     | Starts the development server at http://localhost:4200/.               |
| `npm run build`    | `ng build`                                     | Builds the app for production into `dist/`.                            |
| `npm run watch`    | `ng build --watch --configuration development` | Rebuilds the development build each time a file changes.               |
| `npm test`         | `ng test`                                      | Runs the unit tests with Vitest.                                       |
| `npm run lint`     | `ng lint`                                      | Checks the code with ESLint.                                           |
| `npm run lint:fix` | `ng lint --fix`                                | Checks the code with ESLint and fixes what it can automatically.       |
| `npm run format`   | `prettier --write src`                         | Formats every file in `src/` with Prettier.                            |
| `npm run ng`       | `ng`                                           | Runs any Angular CLI command, e.g. `npm run ng -- generate component`. |
| `prepare`          | `husky`                                        | Installs the Git hooks. Runs on its own after `npm install`.           |

## Pre-commit checks

Before each commit, Husky runs lint-staged on the staged files only:

- `*.ts`, `*.html`: `eslint --fix`, then `prettier --write`
- `*.scss`, `*.css`, `*.json`, `*.md`: `prettier --write`

If ESLint finds an error it cannot fix, the commit is stopped. Fix the error and commit again.
