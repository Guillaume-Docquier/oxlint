import { defineConfig } from "oxlint"
import typescript, { allowReExports } from "./src/typescript.ts"

export default defineConfig({
  extends: [typescript],
  overrides: [{ ...allowReExports, files: ["src/index.ts", "oxfmt.config.ts"] }],
  options: {
    reportUnusedDisableDirectives: "error",
    denyWarnings: true,
  },
})
