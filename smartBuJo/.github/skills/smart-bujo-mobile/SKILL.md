---
name: smart-bujo-mobile
description: Frontend skill for the Smart Bullet Journal project. Use for React Native + Expo screens, mobile navigation, responsive layout, state management, and the analog BuJo visual style.
user-invocable: true
allowed-tools: "Read, Write, Edit, Bash, Glob, Grep"
---

# Smart BuJo Mobile Skill

Use this skill when implementing the React Native frontend for the Smart Bullet Journal.

## Context

- Stack: React Native + Expo.
- Goal: mobile-first experience with a calm, analog BuJo aesthetic.
- Core screens: daily log, tasks, focus mode, strategy views, journal, OCR intake.
- State: use Context API or Zustand for persistent focus timers and app state.

## Visual Language

- Kraft paper tone for strategic areas.
- Dot-grid background for daily and task views.
- Thin ink-like typography and pastel highlighter accents.
- BuJo symbols should be first-class UI elements:
  - `*` pending task
  - `X` done
  - `>` migrated
  - `<` scheduled
  - `-` note

## Layout Rules

- Design for small screens first.
- Prefer stacked layouts and cards with clear spacing.
- Use touch-friendly targets.
- Avoid dense desktop-style navigation.
- Keep focus on fast journaling and daily execution.

## React Native Guidance

- Use Expo-compatible libraries.
- Use React Navigation or a simple stack/tab structure.
- Prefer component-first architecture:
  - split screen container logic from presentation components
  - keep each visual block in `mobile/src/components/*`
  - avoid large monolithic screen files
- Store timer state so it survives navigation changes.
- Use safe area support and adaptive spacing.

## Testing Rules

- Every user flow must include at least:
  - 1 unit test for pure transforms/helpers
  - 1 integration test for UI behavior
- Add stable selectors for tests (`testID`, clear button labels, visible text).
- Cover creation flows that use dialogs/modals (open, fill, submit, success feedback).
- Keep Jest output clean:
  - mock or override icon rendering when needed
  - avoid persistent warnings from third-party UI libs in CI

## Smart BuJo UX Priorities

- Daily log with quick capture
- Focus/Pomodoro mode
- Task migration flow
- Strategy dashboards for SWOT/OKRs
- Journal and memory views
- OCR import flow for handwritten notes

## Checklist

- [ ] Screen structure defined
- [ ] Components extracted by responsibility
- [ ] Theme tokens applied
- [ ] Navigation wired
- [ ] Focus timer persistence implemented
- [ ] BuJo symbols mapped in UI
- [ ] Mobile spacing and touch targets reviewed
- [ ] Unit and integration tests for critical flows
- [ ] Jest run without recurring non-actionable warnings
