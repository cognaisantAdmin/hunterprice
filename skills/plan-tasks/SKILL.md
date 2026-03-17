---
name: plan-tasks
description: Reads a task file and produces an architectural implementation plan, ensuring decisions conform to project standards. Saves the plan to /specs/plans/.
---

# Plan Tasks

This skill reads an entire task file and produces a comprehensive architectural plan for implementing all tasks. The plan is informed by project standards and designed to guide implementation.

## When to Use This Skill

- After generating a task list with `/generate-tasks`
- Before starting implementation of a feature
- When you need to make architectural decisions before writing code

## Process

1. **Receive Task File Path:** The user provides the path to a task file (e.g., `specs/tasks/1-tasks-legal-pages-and-footer.md`). If the user has not provided one, prompt them: "Please provide the path to the task file (e.g., `specs/tasks/1-tasks-legal-pages-and-footer.md`)." Do not proceed until a task file path is provided.
2. **Read Standards:** Read all files in the `.claude/standards/` directory to understand the project's architectural conventions, coding standards, and SCSS patterns.
3. **Read Task File:** Read the provided task file and understand the full scope of work.
4. **Locate and Read PRD:** Using the number prefix from the task filename, locate the corresponding PRD in `specs/prds/` (e.g., task file `1-tasks-billing.md` → PRD `specs/prds/1-prd-billing.md`). Read it to understand the requirements and goals.
5. **Explore Codebase:** Explore the relevant areas of the codebase to understand existing patterns, components, and utilities that should be reused.
6. **Generate Plan:** Produce an architectural plan covering ALL tasks in the file. Ensure all architectural decisions conform to the standards read in step 2. The plan should cover:
   - Overview of the feature and overall approach
   - Files to create or modify
   - Architectural decisions — which patterns/approaches to use and why
   - Task ordering and dependencies
   - Risks and edge cases
7. **Save Plan:** Extract the number prefix N and feature name from the task filename. Save as `specs/plans/N-plan-{feature-name}.md`.
   - Example: `1-tasks-legal-pages-and-footer.md` → `specs/plans/1-plan-legal-pages-and-footer.md`
   - Example: `5-tasks-billing.md` → `specs/plans/5-plan-billing.md`
   - Create the `specs/plans/` directory if it does not exist.

## Plan File Structure

The generated plan must follow this structure:

```markdown
# Plan: {Feature Name}

**PRD:** `specs/prds/{prd-file}`
**Tasks:** `specs/tasks/{task-file}`
**Date:** {YYYY-MM-DD}

## Overview
What this feature accomplishes, the problem it solves, and the overall implementation approach.

## Files to Create/Modify
- `path/to/file.ts` - What changes and why

## Architectural Decisions
- Decision 1: approach chosen and rationale (referencing project standards where applicable)
- Decision 2: ...

## Task Ordering & Dependencies
Notes on execution order, dependencies between tasks, and any parallelism opportunities.

## Risks & Edge Cases
- Risk/edge case and how to handle it
```

## Guidelines

- **Architectural level:** Focus on patterns, approaches, and rationale. Do not write pseudocode or implementation-level detail.
- **Files-to-modify only:** List only the files that will be created or changed. Do not list existing reference files.
- **Standards-driven:** All architectural decisions must conform to the project standards in `.claude/standards/`. Reference specific standards when making decisions.
- **Complete coverage:** The plan must address ALL tasks in the task file, not just a subset.

## Output

- **Format:** Markdown (`.md`)
- **Location:** `/specs/plans/`
- **Filename:** `N-plan-{feature-name}.md` (where N matches the task/PRD number prefix)

## Important

1. Do NOT start implementing the plan
2. Do NOT ask clarifying questions — analyze the codebase and produce the plan directly
3. Always read `.claude/standards/` before generating the plan
