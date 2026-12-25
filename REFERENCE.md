# Repository Reference

## Reference Metadata

| Field              | Value                                                                      |
| ------------------ | -------------------------------------------------------------------------- |
| Repository         | `PhuminDecOKnoi/TypeScript-for-React-API-AI`                               |
| Repository ID      | `1215314254`                                                               |
| Reference Version  | `v1.2.0-ref-2026.12.25`                                                    |
| Project Version    | `v1.2.0-ts7.1-react19-vite8-2026.12.25`                                    |
| Reference Date     | `2026-12-25`                                                               |
| Created Date       | `2026-04-19T18:54:38Z`                                                     |
| Default Branch     | `main`                                                                     |
| Visibility         | `public`                                                                   |
| Status             | `active / not archived`                                                    |
| TypeScript         | `7.1.2`                                                                    |
| React / React DOM  | `19.3.1`                                                                   |
| Vite               | `8.4.6`                                                                    |
| React Plugin       | `@vitejs/plugin-react 6.4.0`                                               |
| Runtime Validation | `Zod 4.6.7`                                                                |
| Lint Baseline      | `ESLint 10.17.0 / typescript-eslint 8.77.0`                                |
| Test Baseline      | `Vitest 5.1.2 / React Testing Library 16.3.3`                              |
| License            | `MIT License`                                                              |
| Naming Standard    | `lowercase-kebab-case` for package names, folders, and documentation files |
| Baseline Commit    | `Pending confirmation from commit history`                                 |

## Version Convention

Documentation reference:

```text
v<major>.<minor>.<patch>-ref-YYYY.MM.DD
```

Project content:

```text
v<major>.<minor>.<patch>-ts<typescript>-react<react-major>-vite<vite-major>-YYYY.MM.DD
```

Current project version:

```text
v1.2.0-ts7.1-react19-vite8-2026.12.25
```

## Current GitHub-Ready Baseline

```text
.
├── .github/
│   ├── pull_request_template.md
│   └── workflows/ci.yml
├── docs/
│   ├── naming-convention.md
│   ├── project-structure.md
│   ├── react-plugin-stack.md
│   ├── react-typescript-object-model.md
│   ├── update-policy.md
│   └── version-matrix.md
├── src/
│   ├── components/
│   ├── services/
│   ├── test/
│   ├── workflows/
│   ├── app.tsx
│   ├── main.tsx
│   └── styles.css
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Control Notes

- Current release candidate references the audit branch, not a merged release.

- Stable npm versions are used as the main documented baseline.
- React and React DOM are kept on the same version.
- TypeScript strict mode, Vite bundler resolution, ESLint flat config, React Hooks rules, Fast Refresh rules, Vitest, and Testing Library are included.
- API and AI payload boundaries use typed models; API responses demonstrate Zod runtime validation.
- Dependency updates must update `package.json`, the version matrix, README, changelog, and this reference register together.
- Commit both generated lockfiles; install with npm ci and npm run setup:lint.

## Maintenance Log

| Version                 | Date         | Description                                                                                                                                                        |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `v1.0.0-ref-2026.07.26` | `2026-07-26` | Initial repository reference register created.                                                                                                                     |
| `v1.0.1-ref-2026.07.26` | `2026-07-26` | Confirmed repository metadata.                                                                                                                                     |
| `v2.0.0-ref-2026.07.26` | `2026-07-26` | Standardized GitHub documentation structure and naming convention.                                                                                                 |
| `v2.1.0-ref-2026.07.26` | `2026-07-26` | Upgraded to the latest stable TypeScript, React, Vite, plugin, lint, validation, and testing baseline; added React application code, tests, documentation, and CI. |
| `v1.2.0-ref-2026.12.25` | `2026-12-25` | Version audit, dependency and regression update.                                                                                                                   |
