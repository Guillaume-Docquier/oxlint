# @guillaume-docquier/oxlint

Shared Oxlint configuration for my TypeScript projects.

## Install

```sh
pnpm add --save-dev @guillaume-docquier/oxlint oxlint oxlint-plugin-eslint oxlint-tsgolint
```

## Use

The package exports three independent configs:

- `typescript` contains the shared TypeScript rules and root settings.
- `react` contains the React rules and browser environment.
- `vitest` contains the Vitest rules and test environment.

Pick the configs your project needs and compose them in `oxlint.config.ts`.

The TypeScript preset requires namespace imports for `node:fs` (for example, `import * as fs from "node:fs"`) and disallows them for all other modules. It disallows re-exports, including type-only forms. It also flags separate exports of imported bindings. To allow re-exports in public entry files, import `allowReExports` and add `{ ...allowReExports, files: ["src/entry.*.ts"] }` to the consuming project's `overrides`.

The shared configs do not contain project-specific file patterns. Scope them in the consuming project when needed. For example, a monorepo can apply `typescript` globally and `react` only to its frontend:

```ts
import { typescript, react } from "@guillaume-docquier/oxlint"
import { defineConfig } from "oxlint"

export default defineConfig({
  extends: [typescript],
  options: {
    reportUnusedDisableDirectives: "error",
    denyWarnings: true,
  },
  ignorePatterns: ["*.gen.*"],
  overrides: [
    {
      ...react,
      files: ["frontend/**/*.{ts,tsx}"],
      excludeFiles: ["frontend/playwright/**/*"],
    },
  ],
})
```
