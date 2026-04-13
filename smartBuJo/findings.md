# Findings & Decisions

<!--
  WHAT: Your knowledge base for the task. Stores everything you discover and decide.
  WHY: Context windows are limited. This file is your "external memory" - persistent and unlimited.
  WHEN: Update after ANY discovery, especially after 2 view/browser/search operations (2-Action Rule).
-->

## Requirements

<!-- Captured from user request -->

- Create the repository bootstrap phase first.
- Include GitHub repository setup, .gitignore, .env, and README.md.
- Create a structured blueprint for the Smart Bullet Journal product.
- Support a mobile-first app with React Native + Expo.
- Use .NET 8 Web API and PostgreSQL for the backend.
- Model the BuJo cascade, tasks, journals, SWOT, OKRs, and time blocks.
- Include AI mentor and OCR flows without a vector database.
- Preserve an analog paper-like UI and BuJo symbols.
- Support encryption and LGPD-friendly image handling.
- Prioritize app implementation first, then persistence integration.
- Add a Material-like component library to the React Native app.
- Move top header controls into a sidebar activated by a larger menu button.
- Keep dark/light mode available from inside the sidebar with clear annotation.
- Keep task rows transparent with BuJo symbols and notebook-like handwritten rhythm.

## Research Findings

- EF Core/Npgsql version mismatch was resolved by aligning packages to 8.0.4.
- All new test suites pass for backend and frontend.
- Backend tests were implemented in two layers:
  - unit tests for controller-level behavior
  - integration tests using WebApplicationFactory and InMemory DbContext
- Frontend tests were implemented with Jest and React Native Testing Library:
  - unit tests for task mapping
  - integration test for app boot + API loading behavior
- Mobile app now consumes real backend tasks (`GET /api/tasks` and `POST /api/tasks`).
- API CORS policy was added for Expo web origin (`localhost:19006`).
- Mobile supports API base URL override via `EXPO_PUBLIC_API_URL`.
- Docker Compose now orchestrates PostgreSQL, API, and mobile web together.
- A helper script (`scripts/run-all.sh`) was added to run everything with simple commands.
- API startup now applies EF migrations automatically for easier container boot.
- Mobile-first pivot applied: app UI is now the immediate execution focus.
- `react-native-paper` was integrated as the Material component library for Expo.
- New mobile home screen now includes BuJo visual language, focus mode, and task cards.
- Phase 3 started with a working backend solution scaffold and a generated Expo mobile app.
- The .NET solution builds successfully with API, Application, Domain, and Infrastructure projects.
- EF Core + PostgreSQL were configured with dependency injection and connection string resolution.
- A first Task CRUD API was added with DTOs, domain model, DbContext mapping, and `/api/tasks` endpoints.
- Initial EF Core migration (`InitialCreate`) was generated successfully.
- Architecture baseline was documented in docs/architecture.md with bounded contexts and relationships.
- Project-specific skills were added under .github/skills/ for backend and mobile guidance.
- Bootstrap files were created in the workspace: .gitignore, .env, and README.md.
- Repository bootstrap should happen before domain design so project scaffolding is stable.
- The project naturally splits into seven phases: scope, domain design, backend, mobile UI, strategy/memory, AI/integrations, and security/verification.
- The data model is strongly relational and fits PostgreSQL well.
- AI should consume recent raw logs plus consolidated memory rather than indexed fragments.
- Sidebar navigation pattern maps better to dense list workflows inspired by task apps.
- Dot-grid inversion for light/dark mode keeps BuJo identity in both themes.
- Transparent task rows plus line-height locked to grid spacing improves notebook feel.

## Technical Decisions

| Decision                                                      | Rationale                                                |
| ------------------------------------------------------------- | -------------------------------------------------------- |
| Keep EF Core and provider versions aligned                    | Avoids restore conflicts and flaky CI/test builds        |
| Base integration test setup on provided factory pattern       | Keeps test host deterministic and easy to maintain       |
| Keep API URL configurable in mobile                           | Supports web, emulator, and Docker scenarios             |
| Auto-apply migrations during API startup                      | Avoids manual DB setup steps in local container flows    |
| Provide one-command startup script                            | Improves onboarding and daily developer experience       |
| Use react-native-paper for UI composition                     | Accelerates mobile delivery with consistent components   |
| Ship the visual app shell before backend binding              | Improves product feedback loop and UX iteration speed    |
| Start Phase 3 by scaffolding both backend and mobile shells   | Reduces integration risk and validates toolchain early   |
| Implement a minimal CRUD before full auth                     | Enables fast end-to-end validation of the foundation     |
| Document architecture in a dedicated file                     | Keeps README concise and implementation details explicit |
| Add project skills for backend and mobile                     | Makes the project context reusable for future work       |
| Add a dedicated bootstrap phase before planning               | Ensures GitHub, ignore rules, and README exist early     |
| Keep the cascade hierarchy as a recursive PlanningLevel model | Matches the 5y→1d structure cleanly                      |
| Store journaling and SWOT as separate domain areas            | Preserves separation between memory and strategy         |
| Handle AI OCR as an ephemeral pipeline                        | Reduces storage risk and supports LGPD goals             |
| Use AES-256/PBKDF2 for sensitive journal content              | Supports a zero-knowledge style design                   |
| Move theme toggle to sidebar with annotation                  | Matches user expectation and declutters top bar          |
| Use transparent task rows with BuJo symbols                   | Preserves analog notebook readability and visual rhythm  |

## Issues Encountered

| Issue | Resolution                          |
| ----- | ----------------------------------- |
| None  | Blueprint captured without blockers |

## Resources

- User-provided Smart Bullet Journal blueprint

## Visual/Browser Findings

- None

---

_Update this file after every 2 view/browser/search operations_
_This prevents visual information from being lost_
