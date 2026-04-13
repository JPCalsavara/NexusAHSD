---
name: smart-bujo-backend
description: Backend skill for the Smart Bullet Journal project. Use for .NET 8 API, EF Core, PostgreSQL, CQRS/MediatR, domain modeling, migrations, and backend tests.
user-invocable: true
allowed-tools: "Read, Write, Edit, Bash, Glob, Grep"
---

# Smart BuJo Backend Skill

Use this skill when implementing backend work for the Smart Bullet Journal.

## Context

- Stack: .NET 8 Web API, Entity Framework Core, PostgreSQL.
- Architecture: Clean Architecture, DDD, CQRS, MediatR.
- Security: tenant immutability, AES-256 for sensitive data, LGPD-first handling.
- Domain focus: cascades, tasks, journaling, SWOT, OKRs, time blocks, Pomodoro sessions, AI orchestration.

## Core Rules

### 1. Domain First

- Create or update the aggregate/entity before the endpoint.
- Prefer behavioral methods on entities instead of direct property mutation.
- Keep `EmpresaId` immutable.
- Use Value Objects for business fields when applicable.

### 2. Application Layer

- Controllers accept and return DTOs only.
- Use CQRS:
  - write operations: `Command` + `CommandHandler`
  - read operations: `Query` + `QueryHandler`
- Use constructor injection everywhere.
- Propagate `CancellationToken ct = default` through async flows.

### 3. EF Core & Migrations

- Place mappings in Infrastructure configuration classes.
- Avoid EF attributes in domain entities.
- Configure relationships explicitly, including delete behavior.
- Use safe migration names that describe the change.

### 4. Testing

- Every endpoint or service behavior must have at least 3 cases:
  - good case
  - incomplete/edge case
  - bad case
- Use xUnit and Moq.
- Assert domain invariants and tenant immutability.

### 5. Container Build Safety

- If the API Docker build runs `dotnet restore` against the solution, copy all referenced `.csproj` files first, including test projects.
- Keep Dockerfile restore steps aligned with solution structure to avoid `project not found` failures in CI.

## Smart BuJo Domain Priorities

- PlanningLevel cascade (5y → 1d)
- Task statuses: Pending, Done, Migrated, Canceled
- JournalEntry encryption and consolidated memory
- SWOT, Objectives, KeyResults
- Pomodoro and routine blocks
- AI mentor and OCR integration ports

## Checklist

- [ ] Domain model defined
- [ ] DTOs created
- [ ] Command/query handlers implemented
- [ ] EF mappings updated
- [ ] Migration reviewed
- [ ] Tests written
- [ ] API responses documented
