# Regression report — 2026-12-25

Environment: Node 24.24.0, npm 11.21.3. Local verification; no GitHub CI conclusion implied.

| Command                      | Result                  |
| ---------------------------- | ----------------------- |
| npm ci --strict-peer-deps    | Pass                    |
| npm ci --prefix tooling/lint | Pass                    |
| npm ls --all (root and lint) | Pass                    |
| npm run format:check         | Pass                    |
| npm run check                | Pass                    |
| npm run lint                 | Pass                    |
| npm test                     | 4 files, 7 tests passed |
| npm run build                | Pass; Vite 8.4.6        |

Coverage includes typed component, API success/HTTP failure/invalid schema, dashboard API display, and mock AI workflow. Network mocked; no live API/AI, browser E2E, or individually compiled Markdown examples. The TypeScript 6.0.3 lint compiler is intentionally separate from 7.1.2.
