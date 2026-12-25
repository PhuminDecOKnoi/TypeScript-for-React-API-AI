# Version Matrix

Reference date: `2026-12-25`

| Category                    | Package                       |   Version |
| --------------------------- | ----------------------------- | --------: |
| Language                    | `typescript`                  |   `7.1.2` |
| UI                          | `react`                       |  `19.3.1` |
| DOM renderer                | `react-dom`                   |  `19.3.1` |
| Build tool                  | `vite`                        |   `8.4.6` |
| React build plugin          | `@vitejs/plugin-react`        |   `6.4.0` |
| Runtime validation          | `zod`                         |   `4.6.7` |
| Lint engine                 | `eslint`                      | `10.17.0` |
| TypeScript lint integration | `typescript-eslint`           |  `8.77.0` |
| React Hooks lint plugin     | `eslint-plugin-react-hooks`   |   `7.1.1` |
| React Refresh lint plugin   | `eslint-plugin-react-refresh` |   `0.5.8` |
| Formatter                   | `prettier`                    |  `3.10.3` |
| Test runner                 | `vitest`                      |   `5.1.2` |
| React test utilities        | `@testing-library/react`      |  `16.3.3` |
| DOM test utilities          | `@testing-library/dom`        |  `10.4.2` |
| DOM matchers                | `@testing-library/jest-dom`   |   `8.0.0` |
| Browser simulation          | `jsdom`                       |  `31.3.0` |
| React types                 | `@types/react`                |  `19.3.4` |
| React DOM types             | `@types/react-dom`            |  `19.3.0` |
| Node types                  | `@types/node`                 | `24.19.5` |

## Policy

- Use stable npm releases, not beta/canary versions, for the main learning path.
- Update this matrix together with `package.json`, `CHANGELOG.md`, and `REFERENCE.md`.
- Run `npm run check`, `npm run lint`, `npm test`, and `npm run build` after dependency updates.

- ESLint dependencies live in tooling/lint, with TypeScript 6.0.3; root compiler is 7.1.2.
- See [dependency audit](dependency-audit.md) for all direct packages, npm latest vs selected, peers and upstream references.
