# Task Plan: Smart Bullet Journal Blueprint

<!--
  WHAT: This is your roadmap for the entire task. Think of it as your "working memory on disk."
  WHY: After 50+ tool calls, your original goals can get forgotten. This file keeps them fresh.
  WHEN: Create this FIRST, before starting any work. Update after each phase completes.
-->

## Goal

Estruturar o Smart Bullet Journal como um produto mobile-first com backend .NET, PostgreSQL, IA de contexto longo e UI inspirada no BuJo analógico.

## Current Phase

Phase 4

## Phases

### Phase 0: Repository Bootstrap

- [x] Create the GitHub repository
- [x] Add .gitignore and environment scaffolding
- [x] Add README.md with project overview
- **Status:** complete

### Phase 1: Requirements & Scope

- [x] Consolidate the product vision
- [x] Identify domains, stack, and constraints
- [x] Record the blueprint in findings.md
- **Status:** complete

### Phase 2: Architecture & Domain Design

- [x] Create Smart BuJo backend skill for .NET/EF/CQRS
- [x] Create Smart BuJo mobile skill for React Native/Expo
- [x] Define bounded contexts and modules
- [x] Map entities, relationships, and enums
- [x] Decide app/backend/data boundaries
- **Status:** complete

### Phase 3: Backend Foundation

- [x] Scaffold .NET 8 Web API
- [x] Configure PostgreSQL and EF Core
- [x] Implement core CRUD
- [ ] Implement auth baseline
- [ ] Add auth integration tests (token + guarded endpoints)
- [ ] Define tenant-aware auth claims contract for mobile
- [x] Add backend unit and integration tests
- **Status:** in_progress

### Phase 4: Mobile UI & Execution Engine

- [x] Build Expo React Native shell
- [x] Add Material component library (react-native-paper)
- [x] Apply Kraft/Dot Grid theme
- [x] Implement first daily flow and focus UI
- [x] Add Docker Compose + run script for local orchestration
- [x] Connect mobile flows to backend persistence
- [x] Add frontend unit and integration tests
- [x] Add dark/light mode with dot-grid inversion
- [x] Replace top header actions with sidebar navigation
- [x] Align task rows with transparent notebook style
- [ ] Persist theme preference locally
- [ ] Add swipe/update/delete task interactions
- **Status:** in_progress

### Phase 5: Strategy & Memory Modules

- [ ] Implement SWOT, OKRs, and cascade planning
- [ ] Add journaling and consolidated memory
- [ ] Wire daily migration logic
- **Status:** pending

### Phase 6: AI & Integrations

- [ ] Add OCR pipeline for notebook images
- [ ] Add mentor insights with long context
- [ ] Integrate calendar and WhatsApp intake
- **Status:** pending

### Phase 7: Security & Verification

- [ ] Apply AES-256 / zero-knowledge approach
- [ ] Validate LGPD-friendly image handling
- [ ] Review roadmap and delivery readiness
- **Status:** pending

## Key Questions

1. How should the domain be split into modules without overengineering?
2. What is the minimum viable first sprint for the MVP?
3. How will encryption and AI context be handled safely?

## Decisions Made

| Decision                                                           | Rationale                                             |
| ------------------------------------------------------------------ | ----------------------------------------------------- |
| Use WebApplicationFactory + InMemory for backend integration tests | Fast and isolated API integration coverage            |
| Use Jest + Testing Library for mobile tests                        | Covers UI behavior and API integration points quickly |
| Enable API CORS for Expo web origin                                | Allows browser-based mobile client to call backend    |
| Add Docker Compose as the default local orchestrator               | Reduces setup friction and standardizes local run     |
| Pivot to mobile-first implementation before persistence            | Validates UX and interaction model earlier            |
| Use react-native-paper as Material component library               | Provides production-ready mobile components in Expo   |
| Use a phased roadmap from product vision to security               | Keeps the blueprint actionable and sequenced          |
| Treat BuJo symbols and cascades as first-class domain concepts     | Preserves the paper-like workflow in digital form     |
| Keep AI outside the core transactional path                        | Reduces complexity and isolates expensive operations  |

## Errors Encountered

| Error | Attempt | Resolution                           |
| ----- | ------- | ------------------------------------ |
| None  | 1       | Initial setup completed successfully |

## Notes

- Update phase status as you progress: pending → in_progress → complete
- Re-read this plan before major decisions (attention manipulation)
- Log ALL errors - they help avoid repetition

## Next Steps (Reorganized)

1. Backend auth baseline first:
  - implement JWT auth baseline in API
  - guard task endpoints that require identity
  - add integration tests for authenticated and unauthorized scenarios
2. Mobile completion pass:
  - persist selected theme locally
  - add update/delete and migration actions in task rows
  - validate sidebar navigation state against selected list/topic
3. Strategy modules kickoff:
  - deliver first SWOT + OKR entities and endpoints
  - add minimal mobile views for strategy capture
