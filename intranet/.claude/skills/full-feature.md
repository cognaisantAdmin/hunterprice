---
name: full-feature
description: Orchestrates the full feature pipeline — PRD, tasks, plan, implementation, and review — by reading and following each skill in sequence with user checkpoints between phases.
---

# Full Feature Pipeline

This skill orchestrates the entire feature lifecycle from requirements through implementation and review. It coordinates five phases in sequence, threading file paths between them and pausing at checkpoints for user approval.

## When to Use This Skill

- Implementing a new feature end-to-end from a verbal description
- Running the full pipeline: PRD → Tasks → Plan → Implement → Review
- When you want guided checkpoints between planning and implementation

## Pipeline Phases

| Phase | Skill | Input | Output |
|-------|-------|-------|--------|
| 1 | create-prd | User's feature description | `specs/prds/N-prd-{feature}.md` |
| 2 | generate-tasks | PRD file | `specs/tasks/N-tasks-{feature}.md` |
| 3 | plan-tasks | Task file (+ PRD) | `specs/plans/N-plan-{feature}.md` |
| 4 | implement-plan | Plan file (+ tasks, PRD) | Code changes, checked-off tasks |
| 5 | review-implementation | Plan file (+ tasks, PRD) | `specs/reviews/N-review-{feature}.md` |

## Process

### Step 0: Determine Starting Point

Check what the user has provided:

- **Feature description only (most common):** Start at Phase 1.
- **Existing PRD path (e.g., `specs/prds/3-prd-billing.md`):** Skip Phase 1, start at Phase 2. Extract `N` and `{feature}` from the filename.
- **Existing task file path:** Skip Phases 1-2, start at Phase 3.
- **Existing plan file path:** Skip Phases 1-3, start at Phase 4.

Tell the user which phase you are starting from and why.

### Phase 1: Create PRD

1. Read the skill file at `.claude/skills/create-prd/SKILL.md`.
2. Follow its instructions exactly, including asking the user clarifying questions.
3. **IMPORTANT: STOP and WAIT for the user to answer the clarifying questions.** Do not proceed until the user responds and the PRD has been generated and saved.
4. After the PRD is saved, record the output path. Extract `N` (the number prefix) and `{feature}` (the feature slug) from the filename.
   - Example: if saved as `specs/prds/3-prd-billing.md`, then N=`3` and feature=`billing`.

**Checkpoint:** Tell the user:
> Phase 1 complete. PRD saved to `specs/prds/N-prd-{feature}.md`.
> Reply **continue** to proceed to task generation, or review the PRD first and tell me if you want changes.

Wait for the user to respond before proceeding.

### Phase 2: Generate Tasks

1. Read the skill file at `.claude/skills/generate-tasks/SKILL.md`.
2. Follow its instructions, providing the PRD path from Phase 1 as input (do NOT ask the user for the PRD path — you already have it).
3. After the task file is saved, record the output path: `specs/tasks/N-tasks-{feature}.md`.

Tell the user:
> Phase 2 complete. Tasks saved to `specs/tasks/N-tasks-{feature}.md`. Proceeding to planning.

Proceed directly to Phase 3 (no checkpoint needed — tasks are low-risk and easily regenerated).

### Phase 3: Plan Tasks

1. Read the skill file at `.claude/skills/plan-tasks/SKILL.md`.
2. Follow its instructions, providing the task file path from Phase 2 as input (do NOT ask the user for it).
3. After the plan is saved, record the output path: `specs/plans/N-plan-{feature}.md`.

**Checkpoint (mandatory):** Tell the user:
> Phase 3 complete. Plan saved to `specs/plans/N-plan-{feature}.md`.
> **Phase 4 will modify code.** Reply **continue** to begin implementation, or review the plan first and tell me if you want changes.

**Do NOT proceed until the user explicitly confirms.** This checkpoint is mandatory.

### Phase 4: Implement Plan

1. Read the skill file at `.claude/skills/implement-plan/SKILL.md`.
2. Follow its instructions, providing the plan file path from Phase 3 as input (do NOT ask the user for it).
3. This phase will read the plan, task file, PRD, and standards, then execute all tasks sequentially — writing code, running tests, and checking off sub-tasks.
4. After all tasks are complete, note any test failures or issues encountered.

Tell the user:
> Phase 4 complete. All tasks implemented. Proceeding to review.

Proceed directly to Phase 5.

### Phase 5: Review Implementation

1. Read the skill file at `.claude/skills/review-implementation/SKILL.md`.
2. Follow its instructions, providing the plan file path from Phase 3 as input (do NOT ask the user for it).
3. After the review is saved, record the output path: `specs/reviews/N-review-{feature}.md`.

### Step Final: Pipeline Complete

Tell the user:
> Pipeline complete! All artifacts:
> - PRD: `specs/prds/N-prd-{feature}.md`
> - Tasks: `specs/tasks/N-tasks-{feature}.md`
> - Plan: `specs/plans/N-plan-{feature}.md`
> - Review: `specs/reviews/N-review-{feature}.md`
>
> Review status: **{PASS | PASS WITH NOTES | FAIL}**

If the review status is FAIL, summarize the critical/major issues from the review and ask the user how they want to proceed.

## File Path Threading

All phases share the same `N` prefix and `{feature}` slug, derived from the PRD filename created in Phase 1 (or from whichever file the user provided as the starting point). When following each sub-skill's instructions:

- **Do NOT ask the user for file paths that you already know.** Each sub-skill's instructions say to ask the user for an input path — skip that step and supply the path yourself.
- **Do follow the sub-skill's numbering convention.** The N prefix must match across all artifacts.

## Checkpoint Behavior

- If the user says "continue", "yes", "go", "proceed", or similar affirmative → move to the next phase.
- If the user requests changes to the current artifact → make the requested changes, then re-present the checkpoint.
- If the user says "stop", "pause", or "that's enough" → stop the pipeline and tell the user which phase you stopped at and how to resume later (by providing the last generated file path to `/full-feature`).

## Resuming a Partial Pipeline

If the user provides an existing artifact path instead of a feature description, the orchestrator picks up from the appropriate phase. The file path conventions make this unambiguous:

- `specs/prds/N-prd-*.md` → resume from Phase 2
- `specs/tasks/N-tasks-*.md` → resume from Phase 3
- `specs/plans/N-plan-*.md` → resume from Phase 4

## Important

1. Always read each sub-skill's SKILL.md before executing that phase — do not rely on memory or cached instructions
2. Never skip the mandatory checkpoint before Phase 4 (implementation)
3. Do not ask the user for file paths that were produced by a previous phase — thread them automatically
4. If any phase fails or produces an error, stop the pipeline and report the issue to the user
5. Each sub-skill's "Important" and "Guidelines" sections apply during that phase — follow them
