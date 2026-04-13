# Smart BuJo Architecture

## 1. Bounded Contexts

### Strategy Context

- Purpose: long-cycle planning and direction.
- Main concepts: `LifeArea`, `SwotMatrix`, `Objective`, `KeyResult`.
- Responsibilities:
  - Manage SWOT notes per life area.
  - Manage semester objectives and measurable key results.
  - Provide progress snapshots for dashboards.

### Execution Context

- Purpose: daily planning and action.
- Main concepts: `PlanningLevel`, `Task`, `RoutineBlock`, `PomodoroSession`.
- Responsibilities:
  - Maintain cascade structure (5y, 1y, 6m, 1m, 1w, 1d).
  - Execute SMART tasks and migration flow.
  - Track focus sessions and routine blocks.

### Memory Context

- Purpose: journaling and long-term memory synthesis.
- Main concepts: `JournalEntry`, `ConsolidatedMemory`.
- Responsibilities:
  - Store encrypted journal content.
  - Keep a long-horizon AI-maintained memory index.

### Intelligence Context

- Purpose: orchestrate AI features.
- Main concepts: `MentorInsightJob`, `OcrImportRequest`.
- Responsibilities:
  - Build lazy-retrieval prompts from relational logs.
  - Process OCR from notebook images in memory-only pipelines.
  - Update consolidated memory through background workers.

## 2. Domain Model and Relationships

### Enums

- `LifeArea`: HealthPhysical, HealthEmotional, HealthSpiritual, Career, Finance, Education, Relationship, Hobbies.
- `SwotQuadrant`: Strength, Weakness, Opportunity, Threat.
- `PlanningLevelType`: FiveYears, OneYear, SixMonths, OneMonth, OneWeek, OneDay.
- `TaskStatus`: Pending, Done, Migrated, Canceled.

### Entities

- `User`
  - 1:N with `SwotMatrix`, `Objective`, `JournalEntry`, `ConsolidatedMemory`, `PlanningLevel`, `Task`.

- `SwotMatrix`
  - Fields: `Id`, `UserId`, `Area`, `Quadrant`, `Content`.

- `Objective`
  - Fields: `Id`, `UserId`, `Area`, `Title`, `Cycle`, `TargetDate`.
  - 1:N with `KeyResult`.

- `KeyResult`
  - Fields: `Id`, `ObjectiveId`, `Title`, `TargetValue`, `CurrentValue`, `Unit`.
  - 1:N optional with `Task` through `Task.KeyResultId`.

- `PlanningLevel`
  - Fields: `Id`, `UserId`, `ParentId`, `Type`, `Title`.
  - Self-reference hierarchy for cascade planning.

- `Task`
  - Fields: `Id`, `UserId`, `KeyResultId?`, `PlanningLevelId?`, `Title`, `Status`, `EstimatedPomodoros`, `CompletedPomodoros`, `DueDate`.
  - 1:N with `PomodoroSession`.

- `RoutineBlock`
  - Fields: `Id`, `UserId`, `Title`, `StartTime`, `EndTime`, `DaysOfWeek`.

- `PomodoroSession`
  - Fields: `Id`, `TaskId`, `StartTime`, `Duration`, `WasCompleted`.

- `JournalEntry`
  - Fields: `Id`, `UserId`, `Date`, `ContentEncrypted`, `MoodRating`.

- `ConsolidatedMemory`
  - Fields: `Id`, `UserId`, `MarkdownContent`, `UpdatedAt`.

## 3. App vs Backend Boundaries

### Mobile App (React Native + Expo)

- UI rendering and interaction flow.
- Offline draft input for task and journal quick capture.
- Focus timer state persistence (Context API or Zustand).
- Camera/image upload initiation for OCR.
- Secure token storage.

### Backend API (.NET 8)

- Auth and authorization.
- Domain rules and transaction consistency.
- Encryption/decryption services for sensitive fields.
- AI provider orchestration and prompt shaping.
- Integration adapters (calendar, WhatsApp).

### PostgreSQL

- Canonical source for all relational business data.
- Transactional integrity for plans, tasks, sessions, journals.

## 4. AI Integration Pattern (No Vector DB)

### Mentor Insight Flow

1. Query latest 3 months of tasks and journal metadata/content (decrypted server-side when allowed).
2. Read `ConsolidatedMemory` for long-term context.
3. Build one prompt payload and send to LLM.
4. Store generated insight summaries and optional recommendations.

### OCR Flow

1. Mobile sends image stream to backend.
2. Backend forwards image bytes to multimodal model.
3. Model returns structured JSON tasks/notes.
4. Backend maps JSON to domain entities and persists.
5. Image bytes are discarded immediately (no disk persistence).

## 5. Security Baseline

- Encrypt sensitive content with AES-256.
- Derive encryption material via PBKDF2 from user credentials (zero-knowledge oriented model).
- Separate encryption key lifecycle from JWT/session tokens.
- Log only safe metadata, never raw sensitive content.

## 6. Sprint 1 Backlog (Foundation)

- Create solution layout:
  - `src/SmartBuJo.Api`
  - `src/SmartBuJo.Application`
  - `src/SmartBuJo.Domain`
  - `src/SmartBuJo.Infrastructure`
  - `mobile/` (Expo app)
- Implement auth baseline.
- Implement `Task` CRUD and `TaskStatus` transitions.
- Configure PostgreSQL and initial migration.
- Add health-check endpoint and smoke test.
